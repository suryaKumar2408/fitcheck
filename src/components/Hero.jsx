import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero" id="hero">
            {/* Full-bleed background image */}
            <div className="hero__bg">
                <img src="/images/hero-gym.png" alt="Fitness in dark gym" />
            </div>

            {/* Gradient overlay */}
            <div className="hero__overlay" />

            {/* Giant watermark text */}
            <div className="hero__watermark">WELLNESS</div>

            {/* Accent line at bottom */}
            <div className="hero__accent-line" />

            <div className="container hero__content">
                <motion.div
                    className="hero__meta"
                    initial={{ opacity: 0, x: -40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.7 }}
                >
                    <span className="hero__meta-divider" />
                    Redefining Travel Wellness
                </motion.div>

                <motion.h1
                    className="hero__title"
                    initial={{ opacity: 0, y: 60 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15 }}
                >
                    Fit<span className="hero__title-accent">Box</span>
                </motion.h1>

                <motion.p
                    className="hero__tagline"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.35 }}
                >
                    Wellness that travels with you
                </motion.p>

                <motion.p
                    className="hero__subtitle"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.5 }}
                >
                    Professional-grade fitness kits, delivered to your hotel room before you even check in.
                    Stop choosing between your schedule and your health.
                </motion.p>

                <motion.div
                    className="hero__ctas"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.65 }}
                >
                    <a href="#partner" className="btn btn--primary">Partner with Us</a>
                    <a href="#product" className="btn btn--ghost">View the Kits</a>
                </motion.div>
            </div>

            {/* Vertical side text */}
            <motion.div
                className="hero__side-text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1 }}
            >
                Premium &bull; In-Room &bull; Wellness
            </motion.div>

            {/* Scroll indicator */}
            <motion.div
                className="hero__scroll"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 1.2 }}
            >
                <span className="hero__scroll-text">Scroll</span>
                <div className="hero__scroll-line" />
            </motion.div>
        </section>
    );
}
