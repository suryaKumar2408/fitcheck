import { motion } from 'framer-motion';
import './Opportunity.css';

const stats = [
    { value: '$5.6T', label: 'Global Wellness Market' },
    { value: '$320B', label: 'US Corporate Travel Spend' },
    { value: '450M+', label: 'Business Trips Annually (US)' },
    { value: '20%+', label: 'Rise in Wellness Demand Post-2022' },
];

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.1 } }),
};

export default function Opportunity() {
    return (
        <section className="opportunity section section--primary" id="opportunity">
            <div className="container">
                <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    The Opportunity
                </motion.span>

                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    An untapped intersection of two massive industries.
                </motion.h2>

                <div className="opportunity__stats">
                    {stats.map((s, i) => (
                        <motion.div
                            className="opportunity__stat"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <span className="opportunity__stat-value">{s.value}</span>
                            <span className="opportunity__stat-label">{s.label}</span>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    className="opportunity__note"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    No product today sits at this intersection — meeting the traveler in the room they already occupy.
                </motion.p>

                <div className="opportunity__info-cards">
                    <motion.div
                        className="opportunity__info-card"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        <h3>Corporate wellness is mandated</h3>
                        <p>Over 60% of Fortune 500 companies now include travel wellness in their benefits packages.</p>
                    </motion.div>

                    <motion.div
                        className="opportunity__info-card"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.3 }}
                    >
                        <h3>Hotels want differentiation</h3>
                        <p>Premium hotels are actively seeking loyalty-driving amenities that go beyond a standard gym.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
