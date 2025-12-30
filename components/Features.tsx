'use client';

import { motion } from 'framer-motion';
import { Radio, Shield, Users, Zap, BarChart3, Clock, MapPin, AlertCircle, TrendingUp } from 'lucide-react';
import IconWithCircle from './IconWithCircle';

const features = [
    {
        id: 1,
        title: 'Real-Time Tracking',
        description: 'Monitor vehicle location and driver activity in real-time with precision GPS.',
        icon: Radio,
    },
    {
        id: 2,
        title: 'Automated Compliance',
        description: 'Stay compliant with FMCSA regulations automatically with zero manual effort.',
        icon: Shield,
    },
    {
        id: 3,
        title: 'Driver Management',
        description: 'Manage your fleet with intuitive dashboards and detailed driver analytics.',
        icon: Users,
    },
    {
        id: 4,
        title: 'Easy Integration',
        description: 'Connect with your existing systems seamlessly via our robust API.',
        icon: Zap,
    },
    {
        id: 5,
        title: 'Advanced Analytics',
        description: 'Get deep insights into fleet performance, fuel consumption, and efficiency metrics.',
        icon: BarChart3,
    },
    {
        id: 6,
        title: 'Hours of Service',
        description: 'Automatic HOS tracking and alerts to keep drivers safe and compliant.',
        icon: Clock,
    },
    {
        id: 7,
        title: 'Geofencing',
        description: 'Set virtual boundaries and receive instant notifications for location events.',
        icon: MapPin,
    },
    {
        id: 8,
        title: 'Safety Alerts',
        description: 'Real-time notifications for harsh braking, speeding, and safety violations.',
        icon: AlertCircle,
    },
    {
        id: 9,
        title: 'ROI Optimization',
        description: 'Reduce operational costs and maximize profitability with data-driven insights.',
        icon: TrendingUp,
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.15,
            delayChildren: 0.2,
        },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' },
    },
};

export default function Features() {
    return (
        <section id="features" className="features">
            <div className="container">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="features__title"
                >
                    Powerful Features for Modern Fleets
                </motion.h2>

                <motion.div
                    className="features__grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    {features.map((feature) => {
                        const IconComponent = feature.icon;
                        return (
                            <motion.div
                                key={feature.id}
                                className="feature-card"
                                variants={cardVariants}
                                whileHover={{ y: -8 }}
                            >
                                <motion.div
                                    className="feature-card__icon"
                                    whileHover={{
                                        scale: [1, 1.2, 1.1],
                                        rotate: [0, 5, -5, 0],
                                    }}
                                    transition={{
                                        duration: 0.5,
                                        ease: 'easeInOut',
                                    }}
                                >
                                    <IconWithCircle Icon={IconComponent} size={32} />
                                </motion.div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </motion.div>
                        );
                    })}
                </motion.div>
            </div>
        </section>
    );
}
