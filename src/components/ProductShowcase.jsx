import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart, Dumbbell, Zap, ShieldCheck,
    Vibrate, Moon, Droplets, BookOpen,
    StretchHorizontal, Activity, CircleDot,
    Timer, Move, Footprints
} from 'lucide-react';
import './ProductShowcase.css';

const kits = [
    {
        id: 'recovery',
        name: 'Recovery Kit',
        sub: 'Hero Offering',
        icon: <Heart size={22} />,
        items: [
            { name: 'Percussion Massage Gun', icon: <Vibrate size={18} /> },
            { name: 'Sleep Support Supplements', icon: <Moon size={18} /> },
            { name: 'Hydration + Protein Packs', icon: <Droplets size={18} /> },
            { name: 'Recovery Guide Card', icon: <BookOpen size={18} /> },
        ],
    },
    {
        id: 'strength',
        name: 'Strength Kit',
        sub: 'For muscle maintenance',
        icon: <Dumbbell size={22} />,
        items: [
            { name: 'Adjustable Dumbbells', icon: <Dumbbell size={18} /> },
            { name: 'Resistance Bands (3 levels)', icon: <StretchHorizontal size={18} /> },
            { name: 'Full-body Routine Card', icon: <Activity size={18} /> },
            { name: 'Foam Roller', icon: <CircleDot size={18} /> },
        ],
    },
    {
        id: 'cardio',
        name: 'Cardio Kit',
        sub: 'For energy and movement',
        icon: <Zap size={22} />,
        items: [
            { name: 'Speed Jump Rope', icon: <Timer size={18} /> },
            { name: 'Mobility Exercise Mat', icon: <Move size={18} /> },
            { name: 'Bodyweight Circuit Card', icon: <Activity size={18} /> },
            { name: 'Compression Socks', icon: <Footprints size={18} /> },
        ],
    },
];

export default function ProductShowcase() {
    const [activeKit, setActiveKit] = useState(0);

    return (
        <section className="product-showcase section section--dark" id="product">
            <div className="container">
                <div className="product-showcase__header">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        The Product
                    </motion.span>
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Three curated kits. One goal: 15-20 minutes.
                    </motion.h2>
                    <motion.p
                        className="product-showcase__subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Every kit is sealed, sanitized, and optimized for in-room use without special setup.
                    </motion.p>
                </div>

                <motion.div
                    className="product-showcase__tabs"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.25 }}
                >
                    {kits.map((kit, i) => (
                        <button
                            key={kit.id}
                            className={`product-showcase__tab ${activeKit === i ? 'active' : ''}`}
                            onClick={() => setActiveKit(i)}
                        >
                            <span className="product-showcase__tab-icon">{kit.icon}</span>
                            {kit.name}
                        </button>
                    ))}
                </motion.div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeKit}
                        className="product-showcase__content"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.35 }}
                    >
                        <div className="product-showcase__kit-header">
                            <div className="product-showcase__kit-info">
                                <h3>{kits[activeKit].name}</h3>
                                <span className="kit-sub">{kits[activeKit].sub}</span>
                            </div>
                            <div className="product-showcase__badge">
                                <ShieldCheck size={16} />
                                Sealed & Sanitized
                            </div>
                        </div>

                        <div className="product-showcase__items">
                            {kits[activeKit].items.map((item, i) => (
                                <motion.div
                                    className="product-showcase__item"
                                    key={item.name}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ duration: 0.3, delay: i * 0.08 }}
                                >
                                    <div className="product-showcase__item-icon">{item.icon}</div>
                                    <span className="product-showcase__item-name">{item.name}</span>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
