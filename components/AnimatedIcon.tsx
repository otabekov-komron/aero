'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { LucideIcon } from 'lucide-react';

interface AnimatedIconProps {
    Icon: LucideIcon;
    size?: number;
}

export default function AnimatedIcon({ Icon, size = 32 }: AnimatedIconProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '-50px' });

    return (
        <motion.div
            ref={ref}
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
            <motion.svg
                width={size}
                height={size}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                {isInView && (
                    <motion.g
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{
                            pathLength: { duration: 1.5, ease: 'easeInOut' },
                            opacity: { duration: 0.3 },
                        }}
                    >
                        <Icon size={size} style={{ stroke: 'currentColor' }} />
                    </motion.g>
                )}
            </motion.svg>
        </motion.div>
    );
}
