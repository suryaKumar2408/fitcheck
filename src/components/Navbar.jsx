import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Navbar.css';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { label: 'Product', href: '#product' },
        { label: 'How It Works', href: '#experience' },
        { label: 'Business', href: '#business-model' },
        { label: 'Contact', href: '#footer' },
    ];

    return (
        <motion.nav
            className={`navbar ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
        >
            <div className="container navbar__inner">
                <a href="#" className="navbar__logo">
                    Fit<span>Box</span>
                </a>

                <div className={`navbar__links ${menuOpen ? 'open' : ''}`}>
                    {links.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="navbar__link"
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.label}
                        </a>
                    ))}
                    <a href="#partner" className="btn btn--primary navbar__cta" onClick={() => setMenuOpen(false)}>
                        Partner with Us
                    </a>
                </div>

                <div
                    className={`navbar__toggle ${menuOpen ? 'open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                >
                    <span />
                    <span />
                    <span />
                </div>
            </div>
        </motion.nav>
    );
}
