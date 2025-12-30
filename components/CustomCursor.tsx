'use client';

import { useEffect, useState, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
    const [isMounted, setIsMounted] = useState(false);
    const [isPointer, setIsPointer] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    const springConfig = { damping: 25, stiffness: 300 };
    const cursorXSpring = useSpring(cursorX, springConfig);
    const cursorYSpring = useSpring(cursorY, springConfig);

    // Trail dots
    const [trails, setTrails] = useState<{ x: number; y: number; id: string }[]>([]);
    const trailIdCounter = useRef(0);

    // Ensure component only renders on client
    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
            setIsVisible(true);

            // Add trail with unique ID
            trailIdCounter.current += 1;
            const newTrail = {
                x: e.clientX,
                y: e.clientY,
                id: `trail-${Date.now()}-${trailIdCounter.current}`
            };
            setTrails((prev) => [...prev.slice(-8), newTrail]); // Keep last 8 trails
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            const isClickable =
                target.tagName === 'A' ||
                target.tagName === 'BUTTON' ||
                target.closest('a') ||
                target.closest('button') ||
                window.getComputedStyle(target).cursor === 'pointer';

            setIsPointer(!!isClickable);
        };

        const handleMouseLeave = () => {
            setIsVisible(false);
        };

        window.addEventListener('mousemove', moveCursor);
        window.addEventListener('mouseover', handleMouseOver);
        document.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            window.removeEventListener('mouseover', handleMouseOver);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [cursorX, cursorY]);

    // Hide on mobile/touch devices
    useEffect(() => {
        const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
        if (isTouchDevice) {
            setIsVisible(false);
        }
    }, []);

    if (!isMounted || !isVisible) return null;

    return (
        <>
            {/* Trail dots */}
            {trails.map((trail, index) => (
                <motion.div
                    key={trail.id}
                    className="cursor-trail"
                    style={{
                        left: trail.x,
                        top: trail.y,
                    }}
                    initial={{ opacity: 0.6, scale: 1 }}
                    animate={{ opacity: 0, scale: 0 }}
                    transition={{ duration: 0.6, ease: 'easeOut' }}
                />
            ))}

            {/* Main cursor */}
            <motion.div
                className={`custom-cursor ${isPointer ? 'custom-cursor--pointer' : ''}`}
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                }}
            />

            {/* Cursor ring */}
            <motion.div
                className={`custom-cursor-ring ${isPointer ? 'custom-cursor-ring--pointer' : ''}`}
                style={{
                    left: cursorXSpring,
                    top: cursorYSpring,
                }}
            />
        </>
    );
}
