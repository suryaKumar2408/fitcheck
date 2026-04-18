import { motion } from 'framer-motion';
import './GoToMarket.css';

export default function GoToMarket() {
    return (
        <section className="go-to-market section section--primary" id="go-to-market">
            <div className="container">
                <motion.span
                    className="section-label"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Go-To-Market
                </motion.span>
                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                >
                    Start narrow. Prove the model. Then scale.
                </motion.h2>

                <div className="go-to-market__phases">
                    <motion.div
                        className="go-to-market__phase"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                    >
                        <div className="go-to-market__phase-header">Phase 1 — Entry Markets</div>
                        <div className="go-to-market__phase-body">
                            <h4>Target Customers</h4>
                            <ul>
                                <li>Premium and boutique business hotels (4–5 star)</li>
                                <li>Frequent business travelers (10+ trips/year)</li>
                            </ul>
                            <h4>Launch Cities</h4>
                            <p className="go-to-market__cities">New York &nbsp;|&nbsp; Chicago &nbsp;|&nbsp; Dallas &nbsp;|&nbsp; San Francisco</p>
                            <h4>Success Metric</h4>
                            <ul>
                                <li>{'>'}10% opt-in rate &nbsp;|&nbsp; {'>'}4.0 / 5.0 guest rating</li>
                            </ul>
                        </div>
                    </motion.div>

                    <motion.div
                        className="go-to-market__phase"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.25 }}
                    >
                        <div className="go-to-market__phase-header">Phase 2 — Scale</div>
                        <div className="go-to-market__phase-body">
                            <h4>Platform Integrations</h4>
                            <ul>
                                <li>Concur, TripActions, Navan (corporate booking)</li>
                            </ul>
                            <h4>Hotel Chain Partnerships</h4>
                            <ul>
                                <li>White-label for Marriott, Hilton, Hyatt</li>
                            </ul>
                            <h4>Enterprise Wellness</h4>
                            <ul>
                                <li>HR benefit bundles and employee travel programs</li>
                            </ul>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
