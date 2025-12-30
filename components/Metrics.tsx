'use client';

import { motion, useInView } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';

const metrics = [
    { label: 'Compliance Rate', value: 99.9, suffix: '%', decimals: 1 },
    { label: 'Fleets Managed', value: 5000, suffix: '+', decimals: 0 },
    { label: 'Time Saved', value: 40, suffix: '%', decimals: 0 },
    { label: 'Cost Reduction', value: 35, suffix: '%', decimals: 0 },
];

function Counter({ target, decimals = 0 }: { target: number; decimals?: number }) {
    const [count, setCount] = useState(0);
    const countRef = useRef<HTMLSpanElement>(null);
    const isInView = useInView(countRef, { once: true, margin: '-100px' });

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 2000;
        const increment = target / (duration / 16);
        let currentCount = 0;

        const interval = setInterval(() => {
            currentCount += increment;
            if (currentCount >= target) {
                setCount(target);
                clearInterval(interval);
            } else {
                setCount(currentCount);
            }
        }, 16);

        return () => clearInterval(interval);
    }, [target, isInView]);

    return <span ref={countRef}>{decimals > 0 ? count.toFixed(decimals) : Math.floor(count)}</span>;
}

export default function Metrics() {
    return (
        <section className="metrics">
            <div className="container">
                <div className="metrics__grid">
                    {metrics.map((metric, idx) => (
                        <motion.div
                            key={idx}
                            className="metric-item"
                            initial={{ opacity: 0, y: 20, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
                            viewport={{ once: true }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <motion.div
                                className="metric-value"
                                whileHover={{ scale: 1.1 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <Counter target={metric.value} decimals={metric.decimals} />
                                <span>{metric.suffix}</span>
                            </motion.div>
                            <p>{metric.label}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
