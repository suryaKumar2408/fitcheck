import { motion } from 'framer-motion';
import './Experience.css';

const steps = [
    { num: '1', title: 'Select at Booking', desc: 'Add FitBox to your reservation — just like choosing a room type or pillow preference.' },
    { num: '2', title: 'Choose Your Kit', desc: 'Recovery, Strength, or Cardio. Pick the experience that matches your goal.' },
    { num: '3', title: 'Walk In & Start', desc: 'Your kit is in the room before you arrive. Open the door. Start immediately.' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.15 } }),
};

export default function Experience() {
    return (
        <section className="experience section section--primary" id="experience">
            <div className="container">
                <div className="experience__header">
                    <motion.span
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        The Experience
                    </motion.span>
                    <motion.h2
                        className="experience__title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                    >
                        Three steps. Zero friction.
                    </motion.h2>
                </div>

                <div className="experience__cards">
                    {steps.map((step, i) => (
                        <motion.div
                            className="experience__card"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <span className="experience__number">{step.num}</span>
                            <h3>{step.title}</h3>
                            <p>{step.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    className="experience__footer-note"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    Designed around how travelers actually behave — not how brands hope they will.
                </motion.p>
            </div>
        </section>
    );
}
