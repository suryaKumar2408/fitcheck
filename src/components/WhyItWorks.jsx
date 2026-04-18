import { motion } from 'framer-motion';
import { CheckCircle, Brain, Feather, Timer } from 'lucide-react';
import './WhyItWorks.css';

const benefits = [
    { icon: <CheckCircle size={22} />, title: 'Fits real traveler behavior', desc: 'Works around irregular schedules, not against them. No gym time needed — none blocked.' },
    { icon: <Brain size={22} />, title: 'Eliminates decision fatigue', desc: 'Pre-selected kit removes the choice entirely. The barrier to action disappears.' },
    { icon: <Feather size={22} />, title: 'Requires zero effort', desc: 'No packing, no gym bag, no travel time. The environment itself becomes the workout cue.' },
    { icon: <Timer size={22} />, title: 'Works in 15-20 minutes', desc: 'Short enough to be achievable even after a 12-hour day. Long enough to make a real difference.' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.1 } }),
};

export default function WhyItWorks() {
    return (
        <section className="why-it-works section section--primary" id="why-it-works">
            <div className="container">
                <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Why It Works
                </motion.span>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Built for reality. Not for intention.
                </motion.h2>

                <div className="why-it-works__grid">
                    {benefits.map((b, i) => (
                        <motion.div
                            className="why-it-works__card"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <div className="why-it-works__icon">{b.icon}</div>
                            <div>
                                <h3>{b.title}</h3>
                                <p>{b.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <motion.div
                    className="teal-bar"
                    initial={{ opacity: 0, scaleX: 0.8 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    FitBox doesn't ask travelers to change their behavior. It changes the environment instead.
                </motion.div>
            </div>
        </section>
    );
}
