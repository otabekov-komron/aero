'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Target, Users, Zap, Award } from 'lucide-react';

const values = [
    {
        icon: Target,
        title: 'Mission-Driven',
        description: 'We are committed to making fleet management simple, compliant, and efficient for every trucking company.',
    },
    {
        icon: Users,
        title: 'Customer First',
        description: 'Our customers success is our success. We provide 24/7 support and continuous innovation based on your feedback.',
    },
    {
        icon: Zap,
        title: 'Innovation',
        description: 'We leverage cutting-edge technology to deliver the most advanced ELD solutions in the industry.',
    },
    {
        icon: Award,
        title: 'Quality & Compliance',
        description: 'FMCSA certified and rigorously tested to ensure the highest standards of quality and regulatory compliance.',
    },
];

const milestones = [
    { year: '2018', title: 'Company Founded', description: 'Started with a vision to revolutionize fleet management' },
    { year: '2019', title: 'FMCSA Certification', description: 'Achieved full compliance certification' },
    { year: '2021', title: '10,000+ Vehicles', description: 'Reached milestone of serving 10,000+ vehicles' },
    { year: '2023', title: 'Industry Recognition', description: 'Awarded Best ELD Solution by Fleet Management Magazine' },
    { year: '2025', title: 'Global Expansion', description: 'Expanded services to Canada and Mexico' },
];

const team = [
    {
        name: 'John Mitchell',
        role: 'CEO & Founder',
        description: '20+ years in logistics and fleet management',
    },
    {
        name: 'Sarah Chen',
        role: 'CTO',
        description: 'Former tech lead at major transportation company',
    },
    {
        name: 'Michael Rodriguez',
        role: 'VP of Customer Success',
        description: 'Dedicated to ensuring customer satisfaction',
    },
    {
        name: 'Emily Thompson',
        role: 'Head of Product',
        description: 'Driving innovation in ELD technology',
    },
];

export default function About() {
    return (
        <main className="about-page">
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <Link href="/" className="back-link">
                        <ArrowLeft size={20} />
                        <span>Back to Home</span>
                    </Link>

                    {/* Hero Section */}
                    <section className="about-hero">
                        <h1>About ELD Solutions</h1>
                        <p className="hero-subtitle">
                            Simplifying fleet management and compliance for trucking companies across North America
                        </p>
                    </section>

                    {/* Mission Section */}
                    <section className="about-section">
                        <div className="section-content">
                            <h2>Our Mission</h2>
                            <p className="large-text">
                                We believe fleet management should be simple, not complicated. Our mission is to provide
                                trucking companies with reliable, easy-to-use ELD technology that ensures compliance,
                                improves safety, and increases operational efficiency.
                            </p>
                            <p className="large-text">
                                Since 2018, we&apos;ve helped thousands of fleets transition to electronic logging with confidence,
                                providing not just technology, but partnership and support every step of the way.
                            </p>
                        </div>
                    </section>

                    {/* Stats Section */}
                    <section className="about-stats">
                        <div className="stat-item">
                            <div className="stat-image-wrapper">
                                <Image src="/images/fmcsa.png" alt="FMCSA" width={100} height={100} style={{ objectFit: 'contain' }} />
                            </div>
                            <div className="stat-label">Approved Status</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-image-wrapper">
                                <Image src="/images/appstore.png" alt="Download on App Store" width={100} height={100} style={{ objectFit: 'contain' }} />
                            </div>
                            <div className="stat-label">Available on iOS</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-image-wrapper">
                                <Image src="/images/googleplay.png" alt="Get it on Google Play" width={80} height={120} style={{ objectFit: 'contain' }} />
                            </div>
                            <div className="stat-label">Available on Android</div>
                        </div>
                        <div className="stat-item">
                            <div className="stat-image-wrapper">
                                <Image src="/images/support.svg" alt="24/7 Support" width={100} height={100} style={{ objectFit: 'contain' }} />
                            </div>
                            <div className="stat-label">Support Available</div>
                        </div>
                    </section>

                    {/* Values Section */}
                    <section className="about-section">
                        <h2 className="section-title">Our Core Values</h2>
                        <div className="values-grid">
                            {values.map((value, index) => (
                                <motion.div
                                    key={index}
                                    className="value-card"
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.5, delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                >
                                    <div className="value-icon">
                                        <value.icon size={32} />
                                    </div>
                                    <h3>{value.title}</h3>
                                    <p>{value.description}</p>
                                </motion.div>
                            ))}
                        </div>
                    </section>


                   

                    {/* Why Choose Us Section */}
                    <section className="about-section">
                        <h2 className="section-title">Why Choose Us?</h2>
                        <div className="why-choose">
                            <div className="why-item">
                                <h3>FMCSA Certified & Compliant</h3>
                                <p>
                                    Our ELD devices meet all federal requirements and are regularly updated to maintain
                                    compliance with changing regulations.
                                </p>
                            </div>
                            <div className="why-item">
                                <h3>Easy Implementation</h3>
                                <p>
                                    Get up and running in 24 hours with our simple installation process, comprehensive training,
                                    and dedicated onboarding support.
                                </p>
                            </div>
                            <div className="why-item">
                                <h3>Reliable Support</h3>
                                <p>
                                    Our US-based support team is available 24/7/365 to help you with any questions or issues.
                                    Average response time under 2 hours.
                                </p>
                            </div>
                            <div className="why-item">
                                <h3>Transparent Pricing</h3>
                                <p>
                                    No hidden fees, no surprises. Simple, straightforward pricing with flexible plans to fit
                                    fleets of any size.
                                </p>
                            </div>
                            <div className="why-item">
                                <h3>Continuous Innovation</h3>
                                <p>
                                    We invest heavily in R&D to bring you the latest features and improvements, always included
                                    in your subscription.
                                </p>
                            </div>
                            <div className="why-item">
                                <h3>Proven Track Record</h3>
                                <p>
                                    Trusted by thousands of fleets with a 98% customer satisfaction rating and industry-leading
                                    retention rate.
                                </p>
                            </div>
                        </div>
                    </section>

                    {/* CTA Section */}
                    <section className="about-cta">
                        <h2>Ready to Join Thousands of Satisfied Customers?</h2>
                        <p>Start your 30-day free trial today. No credit card required.</p>
                        <div className="cta-buttons">
                            <Link href="/#contact" className="btn btn--primary">
                                Get Started
                            </Link>
                            <Link href="/store" className="btn btn--secondary">
                                View Products
                            </Link>
                        </div>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
