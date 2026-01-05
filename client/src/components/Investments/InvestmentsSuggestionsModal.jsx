import Spinner from "../Spinner/Spinner";
import styles from "./InvestmentSuggestionsModal.module.css";

const InvestmentSuggestionsModal = ({
    open,
    loading,
    data,
    error,
    onClose,
}) => {
    if (!open) return null;

    return (
        <div className={styles.overlay} onClick={onClose}>
            <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
                <h3>AI Investment Suggestions</h3>

                {loading && (
                    <div className={styles.loader}>
                        <Spinner />
                        <p>Analyzing your investments…</p>
                    </div>
                )}

                {!loading && error && (
                    <p className={styles.error}>{error}</p>
                )}

                {!loading && data && (
                    <div className={styles.content}>
                        {/* SUMMARY */}
                        <section className={styles.summary}>
                            <h4>Portfolio Summary</h4>
                            <p>{data.summary}</p>
                        </section>

                        {/* ANALYSIS */}
                        <section className={styles.analysis}>
                            <h4>Portfolio Analysis</h4>

                            <div className={styles.analysisGrid}>
                                <div>
                                    <span className={styles.label}>Diversification</span>
                                    <p>{data.portfolioAnalysis.diversification}</p>
                                </div>

                                <div>
                                    <span className={styles.label}>Risk Level</span>
                                    <span
                                        className={`${styles.risk} ${styles[data.portfolioAnalysis.riskLevel.toLowerCase()]
                                            }`}
                                    >
                                        {data.portfolioAnalysis.riskLevel}
                                    </span>
                                </div>
                            </div>

                            <p className={styles.muted}>
                                {data.portfolioAnalysis.concentrationNotes}
                            </p>
                        </section>

                        {/* RECOMMENDATIONS */}
                        <section className={styles.recommendations}>
                            <h4>AI Recommendations</h4>

                            {data.recommendations.map((rec, idx) => (
                                <div key={idx} className={styles.recommendationCard}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.symbol}>
                                            {rec.symbol} ({rec.exchange})
                                        </span>
                                        <span
                                            className={`${styles.action} ${styles[rec.action.toLowerCase()]}`}
                                        >
                                            {rec.action.replace("_", " ")}
                                        </span>
                                    </div>

                                    <p className={styles.reason}>{rec.reasoning}</p>
                                </div>
                            ))}
                        </section>

                        {/* GUIDANCE */}
                        <section className={styles.guidance}>
                            <h4>General Guidance</h4>
                            <ul>
                                {data.generalGuidance.map((g, i) => (
                                    <li key={i}>{g}</li>
                                ))}
                            </ul>
                        </section>

                        <p className={styles.disclaimer}>{data.disclaimer}</p>
                    </div>

                )}

                <div className={styles.actions}>
                    <button className={styles.primary} onClick={onClose}>Close</button>
                </div>
            </div>
        </div>
    );
};

export default InvestmentSuggestionsModal;
