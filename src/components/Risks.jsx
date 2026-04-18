import { motion } from 'framer-motion';
import { ShieldCheck, Truck, Users } from 'lucide-react';
import './Risks.css';

const risks = [
    {
        icon: <ShieldCheck size={24} />,
        title: 'Hygiene & Safety',
        problem: 'Guests may be concerned about reused, shared equipment.',
        mitigation: 'Single-use sealed packaging with visible sanitization certification on every kit.',
    },
    {
        icon: <Truck size={24} />,
        title: 'Logistics Complexity',
        problem: 'Multi-city operations require tight local coordination.',
        mitigation: 'Pilot in one city first. Asset-light partner model eliminates direct logistics ownership.',
    },
    {
        icon: <Users size={24} />,
        title: 'Adoption Uncertainty',
        problem: 'Guests may not opt in during booking.',
        mitigation: 'Prominent placement at checkout. Low price reduces friction. Post-stay surveys inform iteration.',
    },
];

const fadeUp = {
    hidden: { opacity: 0, y: 25 },
    visible: (i) => ({ opacity: 1, y: 0, transition: { duration: 0.45, delay: i * 0.12 } }),
};

export default function Risks() {
    return (
        <section className="risks section section--dark" id="risks">
            <div className="container">
                <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Risks & Mitigation
                </motion.span>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Known risks. Clear responses.
                </motion.h2>

                <div className="risks__cards">
                    {risks.map((r, i) => (
                        <motion.div
                            className="risks__card"
                            key={i}
                            custom={i}
                            variants={fadeUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                        >
                            <div className="risks__icon">{r.icon}</div>
                            <h3>{r.title}</h3>
                            <p>{r.problem}</p>
                            <span className="risks__mitigation-label">Mitigation</span>
                            <p className="risks__mitigation">{r.mitigation}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
