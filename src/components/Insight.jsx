import { motion } from 'framer-motion';
import { Clock, MonitorSmartphone, Zap } from 'lucide-react';
import './Insight.css';

export default function Insight() {
    const icons = [
        { icon: <Clock size={28} />, label: 'Routine' },
        { icon: <MonitorSmartphone size={28} />, label: 'Environment' },
        { icon: <Zap size={28} />, label: 'Time' },
    ];

    return (
        <section className="insight section section--dark" id="insight">
            <div className="container">
                <div className="insight__content">
                    <div>
                        <motion.span
                            className="section-label"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            The Insight
                        </motion.span>

                        <motion.h2
                            className="insight__headline"
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7, delay: 0.1 }}
                        >
                            This is not a fitness problem.
                            <span className="insight__headline--accent">It is a control problem.</span>
                        </motion.h2>

                        <motion.p
                            className="insight__body"
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            When professionals travel, they lose control over their routine, their environment, and their time.
                            Traditional solutions try to fix the fitness. FitBox fixes the control.
                        </motion.p>

                        <motion.div
                            className="insight__icons"
                            initial={{ opacity: 0, y: 25 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.3 }}
                        >
                            {icons.map((item, i) => (
                                <div className="insight__icon-item" key={i}>
                                    <div className="insight__icon-circle">{item.icon}</div>
                                    <span className="insight__icon-label">{item.label}</span>
                                </div>
                            ))}
                        </motion.div>

                        <motion.p
                            className="insight__restore"
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                        >
                            Restore these — and habits return automatically.
                        </motion.p>
                    </div>

                    <motion.div
                        className="insight__right"
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        <span className="insight__big-text">Control</span>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
