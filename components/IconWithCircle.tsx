'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface IconWithCircleProps {
    Icon: LucideIcon;
    size?: number;
}

export default function IconWithCircle({ Icon, size = 32 }: IconWithCircleProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    const circleRadius = size / 2 + 8;
    const circumference = 2 * Math.PI * circleRadius;

    return (
        <motion.div
            ref={ref}
            style={{ position: 'relative', display: 'inline-flex' }}
            animate={{
                scale: [1, 1.05, 1],
            }}
            transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: 'reverse',
                ease: 'easeInOut',
            }}
        >
            <svg
                width={size + 20}
                height={size + 20}
                style={{ position: 'absolute', top: -10, left: -10 }}
            >
                <motion.circle
                    cx={(size + 20) / 2}
                    cy={(size + 20) / 2}
                    r={circleRadius}
                    stroke="currentColor"
                    strokeWidth="2"
                    fill="none"
                    opacity="0.3"
                    initial={{ pathLength: 0 }}
                    animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
                    transition={{
                        duration: 1.5,
                        ease: 'easeInOut',
                    }}
                    style={{
                        strokeDasharray: circumference,
                        strokeDashoffset: 0,
                    }}
                />
            </svg>
            <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
                transition={{
                    duration: 0.6,
                    delay: 0.3,
                    ease: 'easeOut',
                }}
            >
                <Icon size={size} />
            </motion.div>
        </motion.div>
    );
}
