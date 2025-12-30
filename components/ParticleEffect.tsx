'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Particle {
    id: number;
    x: number;
    y: number;
}

export default function ParticleEffect() {
    const [isMounted, setIsMounted] = useState(false);
    const [particles, setParticles] = useState<Particle[]>([]);

    // Ensure component only renders on client
    useEffect(() => {
        setIsMounted(true);
    }, []);

    useEffect(() => {
        const handleClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement;

            // Only create particles on buttons and links
            const isInteractive =
                target.tagName === 'BUTTON' ||
                target.tagName === 'A' ||
                target.closest('button') ||
                target.closest('a');

            if (!isInteractive) return;

            const particleCount = 12;
            const newParticles: Particle[] = [];

            for (let i = 0; i < particleCount; i++) {
                newParticles.push({
                    id: Date.now() + i,
                    x: e.clientX,
                    y: e.clientY,
                });
            }

            setParticles((prev) => [...prev, ...newParticles]);

            // Clean up after animation completes
            setTimeout(() => {
                setParticles((prev) =>
                    prev.filter((p) => !newParticles.find((np) => np.id === p.id))
                );
            }, 1000);
        };

        document.addEventListener('click', handleClick);
        return () => document.removeEventListener('click', handleClick);
    }, []);

    if (!isMounted) return null;

    return (
        <div className="particle-container">
            <AnimatePresence>
                {particles.map((particle, index) => {
                    const angle = (360 / 12) * (index % 12);
                    const velocity = 100 + Math.random() * 50;
                    const radian = (angle * Math.PI) / 180;
                    const x = Math.cos(radian) * velocity;
                    const y = Math.sin(radian) * velocity;

                    return (
                        <motion.div
                            key={particle.id}
                            className="particle"
                            initial={{
                                x: particle.x,
                                y: particle.y,
                                opacity: 1,
                                scale: 1,
                            }}
                            animate={{
                                x: particle.x + x,
                                y: particle.y + y,
                                opacity: 0,
                                scale: 0,
                            }}
                            exit={{ opacity: 0 }}
                            transition={{
                                duration: 0.8,
                                ease: 'easeOut',
                            }}
                        />
                    );
                })}
            </AnimatePresence>
        </div>
    );
}
