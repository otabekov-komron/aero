'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import MagneticButton from './MagneticButton';

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2,
            delayChildren: 0.3,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export default function Hero() {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 150]);
    const opacity = useTransform(scrollY, [0, 300], [1, 0]);

    return (
        <section className="hero">
            <motion.div className="hero__bg" style={{ y }} />
            <motion.div className="hero__overlay" style={{ opacity }} />

            <motion.div
                className="hero__content"
                variants={containerVariants}
                initial="hidden"
                animate="visible"
            >
                <motion.h1 variants={itemVariants}>
                    Stay Compliant. Reduce Costs. Scale Faster.
                </motion.h1>
                <motion.p variants={itemVariants}>
                    The intelligent ELD platform that automates FMCSA compliance, eliminates paperwork, and gives your fleet complete visibility in real-time.
                </motion.p>
                <motion.div variants={itemVariants}>
                    <MagneticButton className="btn btn--primary">
                        Get Started Free
                    </MagneticButton>
                </motion.div>
            </motion.div>
        </section>
    );
}
