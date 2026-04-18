import { Linkedin, Instagram } from 'lucide-react';
import './Footer.css';

export default function Footer() {
    return (
        <footer className="footer" id="footer">
            <div className="container">
                <div className="footer__grid">
                    <div className="footer__brand">
                        <h3>Fit<span>Box</span></h3>
                        <p>Professional-grade wellness kits delivered to your hotel room before you check in. Built for reality. Not for intention.</p>
                    </div>

                    <div className="footer__column">
                        <h4>Products</h4>
                        <a href="#product">Recovery Kit</a>
                        <a href="#product">Strength Kit</a>
                        <a href="#product">Cardio Kit</a>
                    </div>

                    <div className="footer__column">
                        <h4>Company</h4>
                        <a href="#solution">About</a>
                        <a href="#partner">Partner Hotels</a>
                        <a href="#business-model">Corporate Wellness</a>
                    </div>

                    <div className="footer__column">
                        <h4>Connect</h4>
                        <a href="#footer">Contact Us</a>
                        <a href="#footer">Press Kit</a>
                        <a href="#footer">Careers</a>
                    </div>
                </div>

                <div className="footer__bottom">
                    <span className="footer__tagline">FitBox: Built for reality. Not for intention.</span>
                    <div className="footer__socials">
                        <a href="#" className="footer__social-link" aria-label="LinkedIn">
                            <Linkedin size={18} />
                        </a>
                        <a href="#" className="footer__social-link" aria-label="Instagram">
                            <Instagram size={18} />
                        </a>
                    </div>
                    <span className="footer__copyright">© 2025 FitBox Inc. All rights reserved.</span>
                </div>
            </div>
        </footer>
    );
}
