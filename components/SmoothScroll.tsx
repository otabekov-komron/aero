'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';

export default function SmoothScroll() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
            infinite: false,
            autoResize: true,
            syncTouch: true,
        });

        function raf(time: number) {
            lenis.raf(time);
            requestAnimationFrame(raf);
        }

        requestAnimationFrame(raf);

        // Force resize multiple times to ensure proper scroll height calculation
        const resizeTimeouts = [100, 300, 500, 1000];
        resizeTimeouts.forEach(delay => {
            setTimeout(() => {
                lenis.resize();
            }, delay);
        });

        // Listen for window resize events
        const handleResize = () => {
            lenis.resize();
        };
        window.addEventListener('resize', handleResize);

        return () => {
            lenis.destroy();
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return null;
}
