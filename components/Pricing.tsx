'use client';

import { motion } from 'framer-motion';
import TiltCard from './TiltCard';

const plans = [
    {
        id: 1,
        name: 'Free Trial',
        price: 'FREE',
        period: '',
        description: 'Perfect for small fleets',
        features: ['ELD', 'Fleet management', 'Log Annotiation', 'Asset Tracker', 'IFTA Reports', 'GPS Tracking', 'Tracking History', 'Chat and Walkie talkie'],
    },

    {
        id: 2,
        name: 'Professional',
        price: '79$',
        period: '/month',
        featured: true,
        description: 'Bonus tools and options',
         features: ['ELD', 'Fleet management', 'Log Annotiation', 'Asset Tracker', 'IFTA Reports', 'GPS Tracking', 'Tracking History', 'Chat and Walkie talkie'],
    },
    {
        id: 3,
        name: 'Basic Plan',
        price: '$29',
        period: '/month',
        description: 'For growing operations',
        features: ['ELD', 'Fleet management', 'Log Annotiation', 'Asset Tracker', 'IFTA Reports', 'GPS Tracking', 'Tracking History', 'Chat and Walkie talkie'],
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.95 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: 'easeOut' },
    },
};

export default function Pricing() {
    return (
        <section id="pricing" className="pricing">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="pricing__title"
                >
                    Simple, Transparent Pricing
                </motion.h2>

                <motion.div
                    className="pricing__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {plans.map((plan) => (
                        <motion.div
                            key={plan.id}
                            variants={cardVariants}
                        >
                            <TiltCard
                                className={`price-card ${plan.featured ? 'featured' : ''}`}
                                tiltAmount={plan.featured ? 12 : 10}
                            >
                                {plan.featured && (
                                    <motion.div
                                        className="featured-badge"
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        Popular
                                    </motion.div>
                                )}
                                <h3>{plan.name}</h3>
                                <div className="price-tag">
                                    <span className="price-amount">{plan.price}</span>
                                    <span className="price-period">{plan.period}</span>
                                </div>
                                <p className="price-description">{plan.description}</p>

                                <ul className="price-features">
                                    {plan.features.map((feature, idx) => (
                                        <li key={idx}>{feature}</li>
                                    ))}
                                </ul>

                                <button className="btn btn--primary" style={{ width: '100%' }}>
                                    Get Started
                                </button>
                            </TiltCard>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
