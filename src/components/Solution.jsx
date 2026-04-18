import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import './Solution.css';

export default function Solution() {
    return (
        <section className="solution section section--dark" id="solution">
            <div className="container">
                <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    The Solution
                </motion.span>

                <div className="solution__grid">
                    <motion.div
                        className="solution__left"
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>FitBox</h2>
                        <p className="solution__desc">A hotel-integrated, in-room wellness service.</p>
                        <ul className="solution__list">
                            <li>Guests select a wellness kit at the time of booking</li>
                            <li>Kit is placed in the room before check-in</li>
                            <li>15–20 minute sessions — no gym required</li>
                            <li>Zero friction. Zero extra effort from the guest</li>
                        </ul>
                    </motion.div>

                    <motion.div
                        className="solution__right"
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.15 }}
                    >
                        <h3>The Magic Moment</h3>
                        <p className="solution__moment-text">
                            You open your hotel room door.
                            <br /><br />
                            Instead of thinking:
                            <br />
                            <em>"Should I go to the gym?"</em>
                            <br /><br />
                            You think:
                            <strong>"I can start right now."</strong>
                        </p>
                        <div className="solution__icon-float">
                            <X size={48} strokeWidth={1.5} color="var(--accent)" />
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    className="teal-bar"
                    initial={{ opacity: 0, scaleX: 0.8 }}
                    whileInView={{ opacity: 1, scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                >
                    No setup. &nbsp; No waiting. &nbsp; No decision fatigue. &nbsp; Wellness — already there.
                </motion.div>
            </div>
        </section>
    );
}
