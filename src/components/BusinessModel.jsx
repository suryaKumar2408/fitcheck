import { motion } from 'framer-motion';
import './BusinessModel.css';

const streams = [
    {
        title: 'Per-Stay Guest Fee',
        price: '$20–$30 per kit, per stay',
        desc1: 'Low commitment, high perceived value. No subscription required — guests opt in at checkout.',
    },
    {
        title: 'Hotel Revenue Share',
        price: 'Partnership Model',
        desc1: 'Hotels receive a percentage of each transaction. Incentivizes adoption and deep integration into the booking flow.',
    },
    {
        title: 'Corporate Wellness',
        price: 'Enterprise ARR',
        desc1: 'Bundled packages for companies with active travel policies. HR and travel management integrations.',
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 35 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.5, delay: i * 0.12 } }),
};

export default function BusinessModel() {
    return (
        <section className="business-model section section--dark" id="business-model">
            <div className="container">
                <div className="business-model__top">
                    <motion.div
                        className="business-model__image-wrapper"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <img src="/images/fitbox-product.png" alt="FitBox wellness kit" />
                        <div className="business-model__image-overlay">
                            Revenue<br />Streams
                        </div>
                    </motion.div>

                    <div>
                        <motion.span
                            className="section-label"
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            Business Model
                        </motion.span>
                        <motion.h2
                            className="section-title"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.1 }}
                        >
                            Three revenue streams. Scalable by design.
                        </motion.h2>
                        <motion.p
                            className="section-subtitle"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                        >
                            Built to generate value at every level — from individual guests to enterprise contracts.
                        </motion.p>
                    </div>
                </div>

                <div className="business-model__cards">
                    {streams.map((s, i) => (
                        <motion.div
                            className="business-model__card"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <h3>{s.title}</h3>
                            <span className="price">{s.price}</span>
                            <p>{s.desc1}</p>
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
                    Per-stay keeps entry low. Corporate creates the recurring, scalable revenue base.
                </motion.div>
            </div>
        </section>
    );
}
