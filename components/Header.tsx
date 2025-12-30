'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ThemeToggle from './ThemeToggle';
import MagneticButton from './MagneticButton';

export default function Header() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const mobileNavRef = useRef<HTMLElement>(null);
    const toggleButtonRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                isOpen &&
                mobileNavRef.current &&
                toggleButtonRef.current &&
                !mobileNavRef.current.contains(event.target as Node) &&
                !toggleButtonRef.current.contains(event.target as Node)
            ) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isOpen]);

    const navItems = [
        { label: 'Features', href: '#features' },
        { label: 'About', href: '/about' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'Contact', href: '#contact' },
        { label: 'Store', href: '/store' }

    ];

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        setIsOpen(false);

        // Only handle anchor links (starting with #)
        if (href.startsWith('#')) {
            e.preventDefault();
            const id = href.replace('#', '');
            const element = document.getElementById(id);

            if (element) {
                element.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
        // For page routes (/store, /about), let the default navigation happen
    };

    const containerVariants = {
        hidden: { opacity: 0, y: -20 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: -10 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.4, ease: 'easeOut' },
        },
    };

    return (
        <>
        <motion.header
            className={`header ${isScrolled ? 'header--scrolled' : ''}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
        >
            <div className="header__inner">
                <motion.div
                    className="header__logo"
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <h2>ELD</h2>
                </motion.div>

                {/* Desktop Navigation */}
                <motion.nav
                    className="header__nav"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {navItems.map((item) => (
                        item.href.startsWith('#') ? (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleLinkClick(e, item.href)}
                                className="header__link"
                                variants={itemVariants}
                                whileHover={{ y: -2 }}
                            >
                                {item.label}
                            </motion.a>
                        ) : (
                            <Link key={item.label} href={item.href}>
                                <motion.span
                                    className="header__link"
                                    variants={itemVariants}
                                    whileHover={{ y: -2 }}
                                >
                                    {item.label}
                                </motion.span>
                            </Link>
                        )
                    ))}
                    <ThemeToggle />
                    <motion.div variants={itemVariants}>
                        <MagneticButton className="btn btn--primary">
                            Login
                        </MagneticButton>
                    </motion.div>
                </motion.nav>

                {/* Mobile Menu Button */}
                <div className="header__mobile-controls">
                    <ThemeToggle />
                    <motion.button
                        ref={toggleButtonRef}
                        className={`header__toggle ${isOpen ? 'header__toggle--open' : ''}`}
                        onClick={(e) => {
                            e.stopPropagation();
                            setIsOpen(!isOpen);
                        }}
                        aria-label="Toggle menu"
                        whileTap={{ scale: 0.95 }}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </motion.button>
                </div>
            </div>
        </motion.header>

        {isOpen && (
            <>
                {/* Mobile Navigation Overlay */}
                <div
                    className="header__overlay"
                    onClick={() => setIsOpen(false)}
                />

                {/* Mobile Navigation */}
                <nav
                    ref={mobileNavRef}
                    className="header__mobile-nav"
                >
                    {navItems.map((item) => (
                        item.href.startsWith('#') ? (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(e) => handleLinkClick(e, item.href)}
                                className="header__mobile-link"
                            >
                                {item.label}
                            </a>
                        ) : (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="header__mobile-link"
                                onClick={() => setIsOpen(false)}
                            >
                                {item.label}
                            </Link>
                        )
                    ))}
                    <button className="btn btn--primary" style={{ width: '100%' }}>
                        Get Started
                    </button>
                </nav>
            </>
        )}
        </>
    );
}
