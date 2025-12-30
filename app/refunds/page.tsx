'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function RefundsPolicy() {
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

                    <h1>Refunds Policy</h1>
                    <p className="last-updated">Last Updated: December 23, 2025</p>

                    <section className="legal-section">
                        <h2>1. Overview</h2>
                        <p>
                            We are committed to customer satisfaction. This Refunds Policy outlines the conditions under which
                            refunds are available for our ELD hardware and software subscription services.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Software Subscription Refunds</h2>

                        <h3>2.1 Free Trial Period</h3>
                        <p>
                            We offer a 30-day free trial with no credit card required. During this period, you can explore all features
                            of our platform without any commitment. No refund is necessary as no charges are made during the trial.
                        </p>

                        <h3>2.2 Monthly Subscriptions</h3>
                        <p>
                            Monthly subscriptions are billed in advance on a recurring basis. You may cancel your subscription at any time:
                        </p>
                        <ul>
                            <li>Cancellation takes effect at the end of the current billing cycle</li>
                            <li>No refunds are provided for partial months of service</li>
                            <li>Access to the platform continues until the end of the paid period</li>
                            <li>Pro-rated refunds may be considered in exceptional circumstances at our discretion</li>
                        </ul>

                        <h3>2.3 Annual Subscriptions</h3>
                        <p>
                            Annual subscriptions receive a discounted rate in exchange for a one-year commitment:
                        </p>
                        <ul>
                            <li>Full refund available within 30 days of initial purchase if service has not been actively used</li>
                            <li>After 30 days, no refunds are provided for the remaining subscription period</li>
                            <li>Pro-rated refunds may be available in cases of service failure or breach of contract by us</li>
                            <li>Cancellation takes effect at the end of the annual term</li>
                        </ul>

                        <h3>2.4 Add-On Features and Upgrades</h3>
                        <ul>
                            <li>Charges for add-on features are non-refundable once activated</li>
                            <li>Plan upgrades are effective immediately, and the price difference is charged</li>
                            <li>Downgrades take effect at the next billing cycle, with no refunds for the current period</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>3. Hardware Refunds</h2>

                        <h3>3.1 Standard Return Policy</h3>
                        <p>
                            ELD hardware devices may be returned for a full refund within 30 days of purchase if:
                        </p>
                        <ul>
                            <li>The device is in original, unused condition with all packaging and accessories</li>
                            <li>You provide proof of purchase (order number or receipt)</li>
                            <li>The device has not been damaged, modified, or tampered with</li>
                            <li>Return shipping is initiated within 30 days of delivery</li>
                        </ul>

                        <h3>3.2 Defective Hardware</h3>
                        <p>
                            If you receive defective hardware, we will:
                        </p>
                        <ul>
                            <li>Replace the device at no charge if reported within 90 days of purchase</li>
                            <li>Provide a prepaid return shipping label for the defective device</li>
                            <li>Ship the replacement device via expedited shipping</li>
                            <li>Offer a full refund if a replacement is not satisfactory</li>
                        </ul>

                        <h3>3.3 Return Shipping Costs</h3>
                        <ul>
                            <li><strong>Defective products:</strong> We cover all return shipping costs</li>
                            <li><strong>Change of mind:</strong> Customer is responsible for return shipping costs</li>
                            <li><strong>Wrong item shipped:</strong> We cover all shipping costs and provide expedited replacement</li>
                        </ul>

                        <h3>3.4 Restocking Fee</h3>
                        <p>
                            A restocking fee of 15% may apply to hardware returns in the following cases:
                        </p>
                        <ul>
                            <li>Device has been opened and used</li>
                            <li>Original packaging is missing or damaged</li>
                            <li>Accessories or documentation are incomplete</li>
                        </ul>
                        <p>No restocking fee applies to defective products or our shipping errors.</p>
                    </section>

                    <section className="legal-section">
                        <h2>4. How to Request a Refund</h2>

                        <h3>4.1 Refund Request Process</h3>
                        <p>To request a refund, please follow these steps:</p>
                        <ol>
                            <li>Contact our customer support team via email at refunds@eldcompany.com or call 1-800-ELD-HELP</li>
                            <li>Provide your order number, account email, and reason for the refund request</li>
                            <li>Our team will review your request within 2 business days</li>
                            <li>If approved, you'll receive return instructions (for hardware) or confirmation (for software)</li>
                            <li>Refunds are processed within 5-10 business days after approval</li>
                        </ol>

                        <h3>4.2 Required Information</h3>
                        <ul>
                            <li>Full name and account email address</li>
                            <li>Order number or transaction ID</li>
                            <li>Date of purchase</li>
                            <li>Detailed reason for refund request</li>
                            <li>For hardware: Photos of the device and packaging (if applicable)</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>5. Refund Processing</h2>

                        <h3>5.1 Refund Method</h3>
                        <p>
                            Refunds are issued to the original payment method used for purchase:
                        </p>
                        <ul>
                            <li><strong>Credit/Debit Card:</strong> 5-10 business days after approval</li>
                            <li><strong>PayPal:</strong> 3-5 business days after approval</li>
                            <li><strong>Bank Transfer:</strong> 7-14 business days after approval</li>
                            <li><strong>Wire Transfer:</strong> Available for refunds over $1,000</li>
                        </ul>

                        <h3>5.2 Refund Confirmation</h3>
                        <p>
                            You will receive an email confirmation when:
                        </p>
                        <ul>
                            <li>Your refund request has been received</li>
                            <li>Your refund has been approved or denied</li>
                            <li>The refund has been processed</li>
                        </ul>
                        <p>
                            Please allow your financial institution additional processing time for the funds to appear in your account.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>6. Non-Refundable Items and Services</h2>
                        <p>The following are not eligible for refunds:</p>
                        <ul>
                            <li>Installation services (once completed)</li>
                            <li>Training sessions (once delivered)</li>
                            <li>Custom integration development work</li>
                            <li>Data export or migration services (once completed)</li>
                            <li>Third-party services or add-ons purchased through our platform</li>
                            <li>Promotional or discounted items (unless defective)</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>7. Exceptional Circumstances</h2>
                        <p>
                            We may provide refunds outside the standard policy in cases of:
                        </p>
                        <ul>
                            <li>Extended service outages or platform unavailability</li>
                            <li>Billing errors or unauthorized charges</li>
                            <li>Regulatory changes that prevent use of our service</li>
                            <li>Documented hardship cases</li>
                        </ul>
                        <p>
                            These are handled on a case-by-case basis at the discretion of our management team.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>8. Chargebacks</h2>
                        <p>
                            If you initiate a chargeback with your payment provider instead of contacting us first:
                        </p>
                        <ul>
                            <li>Your account will be immediately suspended</li>
                            <li>All access to the platform and data will be revoked</li>
                            <li>We reserve the right to pursue the outstanding amount and any associated fees</li>
                            <li>Future business relationships may be affected</li>
                        </ul>
                        <p>
                            We encourage you to contact our support team first to resolve any billing disputes amicably.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>9. Policy Updates</h2>
                        <p>
                            We reserve the right to modify this Refunds Policy at any time. Changes will be posted on this page with
                            an updated "Last Updated" date. Significant changes will be communicated via email to active customers.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>10. Contact Information</h2>
                        <p>
                            For refund requests or questions about this policy, please contact:
                        </p>
                        <ul>
                            <li>Email: refunds@eldcompany.com</li>
                            <li>Phone: 1-800-ELD-HELP</li>
                            <li>Support Hours: Monday-Friday, 8:00 AM - 8:00 PM EST</li>
                            <li>Address: 123 Fleet Street, Suite 100, Transport City, TC 12345</li>
                        </ul>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
