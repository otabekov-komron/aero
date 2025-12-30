import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container">
                <div className="footer__content">
                    <div>
                        <h4>ELD Solutions</h4>
                        <p>Fleet management made simple.</p>
                    </div>
                    <div>
                        <h4>Product</h4>
                        <ul>
                            <li><a href="#features">Features</a></li>
                            <li><a href="#pricing">Pricing</a></li>
                            <li><a href="#faq">FAQ</a></li>
                            <li><Link href="/store">Store</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Company</h4>
                        <ul>
                            <li><Link href="/about">About</Link></li>
                            <li><a href="#contact">Contact</a></li>
                            <li><Link href="/warranty">Warranty</Link></li>
                        </ul>
                    </div>
                    <div>
                        <h4>Legal</h4>
                        <ul>
                            <li><Link href="/terms">Terms & Privacy</Link></li>
                            <li><Link href="/cookies">Cookie Policy</Link></li>
                            <li><Link href="/refunds">Refund Policy</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="footer__bottom">
                    <p>&copy; 2025 ELD Solutions. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
