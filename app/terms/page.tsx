'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function TermsAndPrivacy() {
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

                    <h1>Terms of Service & Privacy Policy</h1>
                    <p className="last-updated">Effective as of July 26, 2023</p>

                    <section className="legal-section">
                        <h2>1. Terms of Service</h2>

                        <p>
                            These terms of service ("Agreement") constitute a contract between you and ELD Solutions LLC, limited liability corporation,
                            together with its employees, consultants, directors, successors, subsidiaries, affiliates, and assignees ("Company", "we" or "us")
                            and governs the terms under which you may use services offered by us, whether on behalf of yourself or on behalf of a company or
                            other entity for which you are authorized to act.
                        </p>

                        <h3>Description of the Service</h3>
                        <p>
                            The service means the Company's electronic logging device and fleet management software and includes our websites, mobile websites,
                            and mobile application and any updates or upgrades thereto (the "Service").
                        </p>

                        <h3>Agreement to Terms</h3>
                        <p>
                            Do not access or use the Service if you do not agree to be bound by this Agreement. By downloading, using, or accessing the Service,
                            you are agreeing to this Agreement and any policies or other terms referenced in or incorporated within this Agreement (such as our Privacy Policy).
                        </p>

                        <h3>Access and Use of the Service</h3>
                        <p>
                            Subject to the terms in this Agreement including your compliance with this Agreement, Company only grants you a limited,
                            non-sublicensable, non-exclusive and revocable license to use the Service. Any rights not expressly granted herein are reserved.
                        </p>
                        <ul>
                            <li>You are solely responsible for all activity that occurs under your login or access credentials</li>
                            <li>You may allow other users (employees or independent contractors) to access the Services in accordance with this Agreement</li>
                            <li>You assume sole responsibility for your driving logs and for complying with all state and federal regulations including FMCSA regulations</li>
                            <li>You may use the Service only if you are 18 years or older and capable of forming a binding contract</li>
                            <li>You must provide accurate, complete and up-to-date information for your account</li>
                        </ul>

                        <h3>Unauthorized Use of the Service</h3>
                        <p>You may access and use the Service only for lawful, authorized purposes. You agree not to:</p>
                        <ul>
                            <li>Sell, resell or lease the Services</li>
                            <li>Use Company proprietary information without prior written consent</li>
                            <li>Attempt to breach security measures</li>
                            <li>Decipher, decompile, disassemble or reverse engineer any software</li>
                            <li>Collect or store personally identifiable information from other users without permission</li>
                            <li>Violate any applicable law or regulation</li>
                        </ul>

                        <h3>Data, Privacy and Licenses</h3>
                        <p>
                            "Your Data" means any data and content you create, post, upload, transmit or otherwise make available via the Services.
                            This includes logs, location coordinates, vehicle data, messages, documents, and profile information.
                        </p>
                        <p>
                            You grant us the necessary licenses to Your Data for us to provide the Service to you. This includes allowing us to transmit,
                            store, copy and share Your Data as necessary to operate the Service.
                        </p>

                        <h3>Data Shared Between Drivers and Carriers</h3>
                        <p>
                            When Drivers connect with a Carrier through the Services, the Carrier and other parties connected to that Carrier may access
                            Driver Data. You are responsible for anything you share via your use of the Service.
                        </p>

                        <h3>Changes and Modifications</h3>
                        <p>
                            We may modify this Agreement from time to time. If you use the Service after the effective date of an amendment or modification,
                            you shall be deemed to have accepted that amendment or modification.
                        </p>

                        <h3>Termination</h3>
                        <p>
                            We may terminate your access to the Service at our sole discretion, at any time and without notice. You may cancel your account
                            at any time by sending an email to us at support@eld-example.com.
                        </p>

                        <h3>Disclaimer of Warranties</h3>
                        <p>
                            TO THE MAXIMUM EXTENT ALLOWABLE BY LAW, THE SERVICE IS PROVIDED "AS IS," WITHOUT WARRANTY OF ANY KIND. We make no warranty
                            that the Service will meet your requirements or be available on an uninterrupted, secure, or error-free basis.
                        </p>

                        <h3>Limitation of Liability</h3>
                        <p>
                            To the maximum extent permitted by law, we shall not be liable for any indirect, incidental, special, consequential,
                            or punitive damages arising from your use of our services. Our total liability shall not exceed the amount you paid
                            for the services in the twelve months preceding the claim.
                        </p>

                        <h3>Indemnity</h3>
                        <p>
                            You agree to indemnify and hold Company harmless from any claim or demand, including reasonable attorneys fees, made by
                            any third party due to or arising out of your use of the Service, your violation of this Agreement, or your violation of
                            any rights of a third party.
                        </p>

                        <h3>Governing Law and Dispute Resolution</h3>
                        <p>
                            This Agreement shall be governed by and construed in accordance with the laws of Delaware. Any disputes may be resolved
                            through binding arbitration or in courts located in Delaware.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>2. Privacy Policy</h2>

                        <p>
                            ELD Solutions takes your privacy very seriously. This Privacy Policy applies to the Service (as defined in our Terms of Service).
                            Any terms used but not defined in this Privacy Policy have the meanings assigned to them in our Terms of Service.
                        </p>

                        <h3>2.1 Information We Collect</h3>
                        <p>
                            The primary reason we collect information from you is in order to provide you with our Service and to facilitate your use of the Service.
                            We may collect the following information about you, which may include non-public personal information which can be used to identify an
                            individual ("Personal Information").
                        </p>

                        <h4>Account and Profile Information</h4>
                        <p>
                            When accessing the Service, you provide us with Your Data and Personal Information, including but not limited to your name,
                            mobile phone number, email address (e.g., driver@eld-example.com), mailing address and driver's license information.
                            Personal Information that we collect may also include documentation uploaded to your account by you or third parties to whom
                            you have granted access to your account (including but not limited to motor vehicle records, proof(s) of insurance, and your
                            transportation worker identification credential).
                        </p>

                        <h4>Information Related to Your Use of the Service</h4>
                        <p>We automatically collect, record and store certain information related to your use of the Service such as:</p>
                        <ul>
                            <li>Your Data (as defined in our Terms of Service)</li>
                            <li>Vehicle information and information related to your driving of such vehicle (including but not limited to driver performance data, driving time, on and off duty status, etc)</li>
                            <li>Information you send to third parties using the Service, such as any messages sent to third parties via the Service, or the transmission of Department of Transportation inspection reports</li>
                            <li>Information about your usage of the Service including duration of use, screens or webpages you visit, and other information about your activities within the Service</li>
                        </ul>

                        <h4>Information Sent by Your Mobile Device</h4>
                        <p>
                            We collect certain information indirectly from you while you use the Service such as information about the device you use,
                            hardware and software you use when accessing the Service, and your IP address.
                        </p>

                        <h4>Location Information</h4>
                        <p>
                            We may collect and store information about your location by converting your IP address into a geolocation or by accessing
                            your mobile device's GPS coordinates via the location services on your device.
                        </p>

                        <h3>2.2 How We Share Information with Others</h3>

                        <h4>To Provide the Service</h4>
                        <p>We share information with others in order to provide you with the Service, including:</p>
                        <ul>
                            <li>Motor carrier(s) with which you have an employer, contractor or other business relationship</li>
                            <li>Governmental agencies such as the Department of Transportation or FMCSA upon their request and in order to facilitate transmission of messages and reports by you to these agencies</li>
                            <li>Third parties with whom we have business relationships in order to provide you with the Service</li>
                        </ul>

                        <h4>Our Service Providers</h4>
                        <p>
                            We also share information with third parties who provide services to us, including various analytics services, that help us
                            monitor the performance of the Service and make improvements to the Service based on how you and other users are interacting
                            with and using the Service.
                        </p>

                        <h4>Compliance with Laws</h4>
                        <p>
                            We may share information with law enforcement, government officials or other third parties (i) in connection with a formal request,
                            subpoena, court order, or similar legal procedure; or (ii) when we believe in good faith that disclosure is necessary to comply
                            with the law, prevent physical harm or financial loss, report suspected illegal activity, or to investigate violations of our Terms of Use.
                        </p>

                        <h3>2.3 Your Choices under this Privacy Policy</h3>

                        <h4>Choice to Opt-Out</h4>
                        <p>
                            We offer you choices regarding the collection, use and sharing of your information including Your Data and Your Personal Information
                            and we will respect the choices you make. Please note that if you decide not to provide us with certain information, you may not be
                            able to access the Service or portions thereof.
                        </p>

                        <h4>Opt-Out & Modification</h4>
                        <p>
                            If you want to opt-out of providing us information that we collect from you, please contact us at support@eld-example.com.
                            If you would like to modify information that you have provided us within the Service, including Personal Information, you are
                            able to modify certain information by logging into your account.
                        </p>

                        <h3>2.4 Notices to You and Changes to this Policy</h3>
                        <p>
                            We may occasionally send you push notifications through our Service, including our mobile application, to send you Service-related
                            notifications or notifications of changes to this Privacy Policy or our Terms of Service. You may at any time opt-out from receiving
                            these types of communications by turning them off at the device level through your settings or through the mobile application settings.
                        </p>
                    </section>

                    <section className="legal-section">
                        <h2>3. Contact Us</h2>
                        <p>
                            For any questions regarding this Privacy Policy or Terms of Service, please contact us at:
                        </p>
                        <ul>
                            <li>Email: support@eld-example.com</li>
                            <li>Address: 16192 Coastal Highway, Lewes DE, 19958, USA</li>
                        </ul>
                    </section>
                </motion.div>
            </div>
        </main>
    );
}