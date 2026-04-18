import { motion } from 'framer-motion';
import './Problem.css';

const problems = [
    { num: '01', title: 'Inadequate Gyms', desc: 'Under-equipped, overcrowded, or simply not open when travelers need them.' },
    { num: '02', title: 'Broken Schedules', desc: 'Meetings run long, flights are delayed. Gym time is the first thing to disappear.' },
    { num: '03', title: 'Energy Collapse', desc: 'Long days, time zones, and jet lag drain motivation before the day even ends.' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay: i * 0.15 } }),
};

export default function Problem() {
    return (
        <section className="problem section section--primary" id="problem-section">
            <div className="container">
                {/* Asymmetric layout: image + text */}
                <div className="problem__layout">
                    <motion.div
                        className="problem__image-wrapper"
                        initial={{ opacity: 0, x: -60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src="/images/hotel-fitness.png" alt="Fitness in hotel room" />
                        <div className="problem__image-overlay">
                            <h3>The<br /><span>Problem</span></h3>
                        </div>
                    </motion.div>

                    <motion.div
                        className="problem__text-side"
                        initial={{ opacity: 0, x: 60 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.15 }}
                    >
                        <span className="section-label">Why It Matters</span>
                        <h2>Business travel breaks fitness.</h2>
                        <p className="problem__body-text">
                            Not because people don't care — because the system makes it nearly impossible.
                            The outcome? Travelers who want to stay fit consistently skip workouts. Every single trip.
                        </p>
                        <a href="#solution" className="btn btn--primary">See the Solution</a>
                    </motion.div>
                </div>

                {/* Problem cards */}
                <div className="problem__cards">
                    {problems.map((p, i) => (
                        <motion.div
                            className="problem__card"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <span className="problem__card-number">{p.num}</span>
                            <h3>{p.title}</h3>
                            <p>{p.desc}</p>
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
                    The outcome: Travelers who want to stay fit consistently skip workouts. Every single trip.
                </motion.div>
            </div>
        </section>
    );
}
