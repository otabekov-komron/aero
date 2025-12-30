'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function ProductWarranty() {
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

                    <h1>Product Warranty</h1>
                    <p className="last-updated">Last Updated: December 23, 2025</p>

                    <section className="legal-section">
                        <h2>1. Warranty Overview</h2>
                        <p>
                            We stand behind the quality and reliability of our ELD products. This Limited Warranty covers manufacturing
                            defects and malfunctions in our hardware devices under normal use conditions.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Hardware Warranty Coverage</h2>

                        <h3>2.1 Standard Warranty Period</h3>
                        <ul>
                            <li><strong>ELD Devices:</strong> 2 years from date of purchase</li>
                            <li><strong>Cables and Accessories:</strong> 1 year from date of purchase</li>
                            <li><strong>Mounting Hardware:</strong> 1 year from date of purchase</li>
                            <li><strong>Replacement Devices:</strong> 90 days or remaining warranty period, whichever is longer</li>
                        </ul>

                        <h3>2.2 Extended Warranty</h3>
                        <p>
                            Optional extended warranty plans are available at the time of purchase:
                        </p>
                        <ul>
                            <li><strong>3-Year Extended Warranty:</strong> Extends coverage to 3 years total</li>
                            <li><strong>5-Year Extended Warranty:</strong> Extends coverage to 5 years total with priority support</li>
                            <li><strong>Lifetime Warranty:</strong> Available for Enterprise customers (100+ devices)</li>
                        </ul>

                        <h3>2.3 What is Covered</h3>
                        <p>This warranty covers:</p>
                        <ul>
                            <li>Manufacturing defects in materials and workmanship</li>
                            <li>Hardware malfunctions during normal use</li>
                            <li>Faulty components or circuitry</li>
                            <li>Defective ports, connectors, or interfaces</li>
                            <li>Power supply failures</li>
                            <li>GPS or cellular communication module defects</li>
                            <li>Display or LED indicator issues</li>
                        </ul>

                        <h3>2.4 What is NOT Covered</h3>
                        <p>This warranty does not cover:</p>
                        <ul>
                            <li>Damage from accidents, drops, or physical impact</li>
                            <li>Water damage or exposure to extreme temperatures</li>
                            <li>Damage from improper installation or use</li>
                            <li>Modifications, alterations, or unauthorized repairs</li>
                            <li>Normal wear and tear or cosmetic damage</li>
                            <li>Damage from power surges, electrical issues, or lightning</li>
                            <li>Damage from unauthorized third-party accessories</li>
                            <li>Loss or theft of the device</li>
                            <li>Software issues (covered separately under software support)</li>
                            <li>Damage from viruses, malware, or hacking attempts</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>3. Software Warranty</h2>

                        <h3>3.1 Software Performance Guarantee</h3>
                        <p>
                            We warrant that our software will perform substantially in accordance with the published specifications
                            and documentation for the duration of your subscription.
                        </p>

                        <h3>3.2 Software Updates and Support</h3>
                        <ul>
                            <li>Free software updates and bug fixes during subscription period</li>
                            <li>Security patches provided promptly as needed</li>
                            <li>New feature releases included at no additional cost</li>
                            <li>Technical support available 24/7 for all subscribers</li>
                            <li>Compatibility updates for OS and browser changes</li>
                        </ul>

                        <h3>3.3 Service Level Agreement (SLA)</h3>
                        <p>For subscription customers, we guarantee:</p>
                        <ul>
                            <li><strong>Uptime:</strong> 99.9% platform availability (excluding scheduled maintenance)</li>
                            <li><strong>Support Response:</strong> Within 2 hours for critical issues (24/7)</li>
                            <li><strong>Bug Fixes:</strong> Critical bugs resolved within 48 hours</li>
                            <li><strong>Data Backup:</strong> Daily backups with 30-day retention</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>4. Warranty Claims Process</h2>

                        <h3>4.1 How to File a Warranty Claim</h3>
                        <ol>
                            <li>Contact our support team at warranty@eldcompany.com or call 1-800-ELD-HELP</li>
                            <li>Provide your device serial number, purchase date, and proof of purchase</li>
                            <li>Describe the issue in detail, including any troubleshooting steps already taken</li>
                            <li>Our technician will perform remote diagnostics if possible</li>
                            <li>If a hardware defect is confirmed, we'll provide a prepaid return label</li>
                            <li>Send the defective device in its original packaging (if available)</li>
                            <li>Receive your replacement device via expedited shipping</li>
                        </ol>

                        <h3>4.2 Required Documentation</h3>
                        <ul>
                            <li>Original or digital copy of purchase receipt</li>
                            <li>Device serial number (found on the device label)</li>
                            <li>Description of the defect or malfunction</li>
                            <li>Photos or videos of the issue (if applicable)</li>
                            <li>Installation documentation (for installation-related claims)</li>
                        </ul>

                        <h3>4.3 Processing Time</h3>
                        <ul>
                            <li><strong>Claim Review:</strong> Within 24 hours of submission</li>
                            <li><strong>Return Label Issued:</strong> Within 1 business day after approval</li>
                            <li><strong>Replacement Shipped:</strong> Same day we receive your defective unit</li>
                            <li><strong>Total Turnaround:</strong> Typically 5-7 business days from claim to replacement delivery</li>
                        </ul>

                        <h3>4.4 Advance Replacement Program</h3>
                        <p>
                            For customers with active subscriptions and 10+ devices, we offer advance replacement:
                        </p>
                        <ul>
                            <li>Replacement device shipped before you return the defective unit</li>
                            <li>Temporary credit card authorization required</li>
                            <li>You have 14 days to return the defective device</li>
                            <li>No charge if returned within the specified timeframe</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>5. Warranty Remedies</h2>

                        <h3>5.1 Repair or Replacement</h3>
                        <p>
                            At our discretion, we will either:
                        </p>
                        <ul>
                            <li>Repair the defective device at no charge</li>
                            <li>Replace it with a new or refurbished unit of equal or better specifications</li>
                            <li>Provide a full refund if repair or replacement is not feasible</li>
                        </ul>

                        <h3>5.2 Refurbished Devices</h3>
                        <p>
                            Replacement devices may be new or professionally refurbished units that meet our quality standards.
                            All refurbished devices are thoroughly tested and certified to function like new.
                        </p>

                        <h3>5.3 Service Credits</h3>
                        <p>
                            If a warranty claim results in service disruption exceeding 72 hours, we will provide:
                        </p>
                        <ul>
                            <li>Pro-rated subscription credit for the downtime period</li>
                            <li>1 month of free service for extended disruptions (1 week+)</li>
                            <li>Expedited shipping at no charge for replacement devices</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>6. Warranty Limitations</h2>

                        <h3>6.1 Exclusive Remedy</h3>
                        <p>
                            This warranty provides your exclusive remedy for defective products. We are not liable for:
                        </p>
                        <ul>
                            <li>Indirect, incidental, or consequential damages</li>
                            <li>Lost profits or business interruption</li>
                            <li>Loss of data or information</li>
                            <li>Cost of substitute equipment or services</li>
                            <li>Regulatory fines or penalties</li>
                        </ul>

                        <h3>6.2 Maximum Liability</h3>
                        <p>
                            Our maximum liability under this warranty shall not exceed the purchase price of the defective product
                            or one year of subscription fees, whichever is greater.
                        </p>

                        <h3>6.3 Implied Warranties</h3>
                        <p>
                            To the extent permitted by law, any implied warranties of merchantability or fitness for a particular
                            purpose are limited to the duration of this express warranty.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>7. Warranty Transfer</h2>
                        <p>
                            This warranty is transferable to subsequent owners with the following conditions:
                        </p>
                        <ul>
                            <li>Original proof of purchase must be provided</li>
                            <li>Transfer must be registered with our support team</li>
                            <li>Warranty coverage continues for the remaining original warranty period</li>
                            <li>Extended warranties are non-transferable</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>8. International Warranty</h2>
                        <p>
                            This warranty is valid worldwide with the following considerations:
                        </p>
                        <ul>
                            <li>Products must be returned to our designated service center</li>
                            <li>International shipping costs may apply for out-of-region claims</li>
                            <li>Warranty service is subject to local laws and regulations</li>
                            <li>Replacement devices shipped internationally may incur customs duties (customer's responsibility)</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>9. Preventive Maintenance</h2>
                        <p>
                            To maintain warranty coverage, we recommend:
                        </p>
                        <ul>
                            <li>Regular firmware updates (applied automatically for most devices)</li>
                            <li>Periodic cleaning of device connectors and ports</li>
                            <li>Proper cable management to prevent wear and stress</li>
                            <li>Protection from extreme temperatures and moisture</li>
                            <li>Professional installation for optimal performance and longevity</li>
                        </ul>
                    </section>

                    <section className="legal-section">
                        <h2>10. Contact Information</h2>
                        <p>
                            For warranty claims, technical support, or questions about warranty coverage:
                        </p>
                        <ul>
                            <li>Email: warranty@eldcompany.com</li>
                            <li>Phone: 1-800-ELD-HELP (24/7 Support)</li>
                            <li>Live Chat: Available on our website during business hours</li>
                            <li>Address: 123 Fleet Street, Suite 100, Transport City, TC 12345</li>
                        </ul>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}
