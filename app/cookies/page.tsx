'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function CookiePolicy() {
    return (
        <main className="legal-page">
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

                    <h1>Cookie Policy</h1>
                    <p className="last-updated">Last Updated: December 23, 2025</p>

                    <section className="legal-section">
                        <h2>1. What Are Cookies?</h2>
                        <p>
                            Cookies are small text files that are placed on your device (computer, smartphone, or tablet) when you visit our website.
                            They help us provide you with a better experience by remembering your preferences and understanding how you use our services.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Types of Cookies We Use</h2>

                        <h3>2.1 Essential Cookies</h3>
                        <p>
                            These cookies are necessary for the website to function properly. They enable core functionality such as security,
                            authentication, and account access. You cannot opt-out of these cookies.
                        </p>
                        <ul>
                            <li>Session management and user authentication</li>
                            <li>Security and fraud prevention</li>
                            <li>Load balancing and performance optimization</li>
                        </ul>

                        <h3>2.2 Performance Cookies</h3>
                        <p>
                            These cookies collect information about how visitors use our website, such as which pages are visited most often.
                            This helps us improve the performance and user experience of our platform.
                        </p>
                        <ul>
                            <li>Page load times and error tracking</li>
                            <li>Feature usage analytics</li>
                            <li>Server performance monitoring</li>
                        </ul>

                        <h3>2.3 Functional Cookies</h3>
                        <p>
                            These cookies allow our website to remember choices you make (such as your username, language, or theme preference)
                            and provide enhanced, more personalized features.
                        </p>
                        <ul>
                            <li>Language preferences</li>
                            <li>Theme selection (dark/light mode)</li>
                            <li>Dashboard customization settings</li>
                            <li>Form data retention</li>
                        </ul>

                        <h3>2.4 Analytics Cookies</h3>
                        <p>
                            We use analytics cookies to understand how users interact with our website. This information helps us
                            improve our services and develop new features.
                        </p>
                        <ul>
                            <li>Google Analytics (anonymized IP tracking)</li>
                            <li>User behavior and navigation patterns</li>
                            <li>Feature adoption metrics</li>
                            <li>Conversion tracking</li>
                        </ul>

                        <h3>2.5 Marketing Cookies</h3>
                        <p>
                            These cookies are used to deliver advertisements that are relevant to you. They also limit the number of times
                            you see an advertisement and help measure the effectiveness of marketing campaigns.
                        </p>
                        <ul>
                            <li>Retargeting and remarketing</li>
                            <li>Ad campaign performance tracking</li>
                            <li>Social media integration</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>3. Third-Party Cookies</h2>
                        <p>
                            In addition to our own cookies, we use various third-party cookies to provide analytics and marketing services:
                        </p>
                        <ul>
                            <li><strong>Google Analytics:</strong> To analyze website traffic and user behavior</li>
                            <li><strong>Google Ads:</strong> For advertising and conversion tracking</li>
                            <li><strong>Facebook Pixel:</strong> For social media marketing and analytics</li>
                            <li><strong>LinkedIn Insights:</strong> For B2B marketing and professional network advertising</li>
                            <li><strong>Intercom:</strong> For customer support and live chat functionality</li>
                        </ul>
                        <p>
                            These third parties have their own privacy policies, and we recommend reviewing them to understand
                            how they use your information.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>4. Cookie Duration</h2>
                        <p>Cookies can be either session cookies or persistent cookies:</p>
                        <ul>
                            <li>
                                <strong>Session Cookies:</strong> Temporary cookies that expire when you close your browser.
                                Used for essential functions like authentication.
                            </li>
                            <li>
                                <strong>Persistent Cookies:</strong> Remain on your device for a set period (from days to years)
                                or until you manually delete them. Used for preferences and analytics.
                            </li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>5. How to Manage Cookies</h2>
                        <p>
                            You have the right to decide whether to accept or reject cookies. You can manage your cookie preferences through:
                        </p>

                        <h3>5.1 Browser Settings</h3>
                        <p>
                            Most web browsers automatically accept cookies, but you can modify your browser settings to decline cookies if you prefer.
                            Here's how to manage cookies in popular browsers:
                        </p>
                        <ul>
                            <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies and other site data</li>
                            <li><strong>Firefox:</strong> Settings → Privacy & Security → Cookies and Site Data</li>
                            <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                            <li><strong>Edge:</strong> Settings → Cookies and site permissions → Cookies and site data</li>
                        </ul>

                        <h3>5.2 Our Cookie Consent Tool</h3>
                        <p>
                            When you first visit our website, you'll see a cookie consent banner where you can choose which types of
                            cookies to accept. You can change your preferences at any time by clicking the "Cookie Settings" link in the footer.
                        </p>

                        <h3>5.3 Opt-Out Links</h3>
                        <ul>
                            <li>
                                <strong>Google Analytics:</strong>{' '}
                                <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">
                                    Google Analytics Opt-out Browser Add-on
                                </a>
                            </li>
                            <li>
                                <strong>Network Advertising Initiative:</strong>{' '}
                                <a href="http://www.networkadvertising.org/choices/" target="_blank" rel="noopener noreferrer">
                                    NAI Opt-out Tool
                                </a>
                            </li>
                            <li>
                                <strong>Digital Advertising Alliance:</strong>{' '}
                                <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">
                                    DAA Opt-out Tool
                                </a>
                            </li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>6. Impact of Disabling Cookies</h2>
                        <p>
                            If you choose to disable cookies, some features of our website may not function properly. Specifically:
                        </p>
                        <ul>
                            <li>You may need to log in repeatedly during a session</li>
                            <li>Your preferences and settings won't be saved</li>
                            <li>Some interactive features may not work correctly</li>
                            <li>We won't be able to provide personalized recommendations</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>7. Updates to This Policy</h2>
                        <p>
                            We may update this Cookie Policy from time to time to reflect changes in technology, legislation, or our business practices.
                            We will notify you of any significant changes by posting the updated policy on our website and updating the "Last Updated" date.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>8. Contact Us</h2>
                        <p>
                            If you have questions about our use of cookies or this Cookie Policy, please contact us at:
                        </p>
                        <ul>
                            <li>Email: privacy@eldcompany.com</li>
                            <li>Phone: 1-800-ELD-HELP</li>
                            <li>Address: 123 Fleet Street, Suite 100, Transport City, TC 12345</li>
                        </ul>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
