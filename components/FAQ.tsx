'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
    question: string;
    answer: string;
}

const faqData: FAQItem[] = [
    {
        question: 'What is an ELD and why do I need one?',
        answer: 'An Electronic Logging Device (ELD) is a technology that automatically records driving time and Hours of Service (HOS) for commercial motor vehicle drivers. It\'s required by law for most commercial drivers to ensure compliance with federal safety regulations and prevent driver fatigue.',
    },
    {
        question: 'How long does it take to install and set up?',
        answer: 'Installation is quick and easy! The hardware can be installed in under 15 minutes by plugging it into your vehicle\'s diagnostic port. Our team will guide you through the software setup, and most fleets are fully operational within 24 hours.',
    },
    {
        question: 'Is my data secure and private?',
        answer: 'Absolutely. We use bank-level encryption to protect all your data. Your information is stored securely in the cloud with multiple backup systems. We never share your data with third parties without your explicit consent, and we\'re fully compliant with all data protection regulations.',
    },
    {
        question: 'What happens if I lose internet connection?',
        answer: 'Our ELD system continues to work offline and stores all data locally. Once you regain internet connection, the data automatically syncs to the cloud. This ensures you never lose any important logs or compliance information.',
    },
    {
        question: 'Do you offer training and support?',
        answer: 'Yes! We provide comprehensive onboarding training for all drivers and dispatchers. Our support team is available 24/7 via phone, email, and live chat. We also offer video tutorials, user guides, and regular webinars to help you get the most out of our system.',
    },
    {
        question: 'Can I try it before committing?',
        answer: 'Of course! We offer a 30-day free trial with no credit card required. This gives you full access to all features so you can see how our ELD system works for your fleet before making any commitment.',
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="faq">
            <div className="container">
                <motion.div
                    className="faq__header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    <h2>Frequently Asked Questions</h2>
                    <p>Got questions? We&apos;ve got answers. Find everything you need to know about our ELD solution.</p>
                </motion.div>

                <div className="faq__list">
                    {faqData.map((faq, index) => (
                        <motion.div
                            key={index}
                            className="faq__item"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            viewport={{ once: true }}
                        >
                            <button
                                className={`faq__question ${openIndex === index ? 'active' : ''}`}
                                onClick={() => toggleFAQ(index)}
                            >
                                <span>{faq.question}</span>
                                <motion.div
                                    animate={{ rotate: openIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                >
                                    <ChevronDown size={24} />
                                </motion.div>
                            </button>

                            <AnimatePresence>
                                {openIndex === index && (
                                    <motion.div
                                        className="faq__answer"
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <p>{faq.answer}</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
