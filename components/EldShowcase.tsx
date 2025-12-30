'use client';

import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const steps = [
    {
        title: 'Dashboard Overview',
        description: 'Get instant visibility into your entire fleet with our intuitive dashboard.',
        image: '/images/macbook.png',
    },
    {
        title: 'Driver Insights',
        description: 'Monitor individual driver performance and compliance metrics in real-time.',
        image: '/images/ipad.jpg',
    },
    {
        title: 'Compliance Reports',
        description: 'Generate detailed FMCSA compliance reports automatically.',
        image: '/images/macbook.png',
    },
    {
        title: 'Mobile Access',
        description: 'Drivers and managers can access critical information on the go.',
        image: '/images/iphone.webp',
    },
];

export default function ELDShowcase() {
    const containerRef = useRef<HTMLDivElement>(null);
    const [activeStep, setActiveStep] = useState(0);
    const [isMobile, setIsMobile] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ['start start', 'end end'],
    });

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth <= 768);
        };
        checkMobile();
        window.addEventListener('resize', checkMobile);
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    useEffect(() => {
        if (isMobile) return;
        const unsubscribe = scrollYProgress.onChange((latest) => {
            const step = Math.floor(latest * steps.length);
            setActiveStep(Math.min(step, steps.length - 1));
        });
        return () => unsubscribe();
    }, [scrollYProgress, isMobile]);

    if (isMobile) {
        return (
            <section className="eld-showcase-mobile">
                <div className="container">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="eld-showcase-mobile__item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                        >
                            <motion.div
                                className="eld-showcase-mobile__text"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                            >
                                <h3>{step.title}</h3>
                                <p>{step.description}</p>
                            </motion.div>
                            <motion.div
                                className="eld-showcase-mobile__image"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: 0.3 }}
                            >
                                <img src={step.image} alt={step.title} />
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </section>
        );
    }

    return (
        <section ref={containerRef} className="eld-showcase">
            <div className="eld-showcase__inner">
                <div className="eld-showcase__content">
                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            className="eld-showcase__step"
                            initial={false}
                            animate={
                                activeStep === index
                                    ? { opacity: 1, x: 0 }
                                    : { opacity: 0, x: -40 }
                            }
                            transition={{ duration: 0.5, ease: 'easeInOut' }}
                        >
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="eld-showcase__devices">
                    <div className="eld-showcase__device">
                        {steps.map((step, index) => (
                            <motion.img
                                key={index}
                                src={step.image}
                                alt={step.title}
                                className="eld-showcase__image"
                                initial={false}
                                animate={{
                                    opacity: activeStep === index ? 1 : 0
                                }}
                                transition={{ duration: 0.5, ease: 'easeInOut' }}
                                style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%'
                                }}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
