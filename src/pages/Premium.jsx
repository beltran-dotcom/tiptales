import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useSettings } from '../context/SettingsContext';
import { motion } from 'framer-motion';
import './Premium.css';

const Premium = () => {
    const { t } = useLanguage();
    const { setIsPremium } = useSettings();
    const [expandedPlan, setExpandedPlan] = React.useState(null);

    const plans = [
        {
            id: 'monthly',
            name: t('premium.monthly.name'),
            price: '1,99€',
            period: t('premium.monthly.period'),
            features: [
                { id: 'f1', label: t('premium.monthly.f1') },
                { id: 'f2', label: t('premium.monthly.f2') },
                { id: 'f3', label: t('premium.monthly.f3') },
                { id: 'f4', label: t('premium.monthly.f4') },
                { id: 'f5', label: t('premium.monthly.f5') },
                { id: 'f6', label: t('premium.monthly.f6') }
            ],
            recommended: true
        },
        {
            id: 'yearly',
            name: t('premium.yearly.name'),
            price: '19,99€', // 12 months for less than 10
            period: t('premium.yearly.period'),
            features: [
                { id: 'f1', label: t('premium.monthly.f1') },
                { id: 'f2', label: t('premium.monthly.f2') },
                { id: 'f3', label: t('premium.monthly.f3') },
                { id: 'f5', label: t('premium.monthly.f5') },
                { id: 'f6', label: t('premium.monthly.f6') }
            ],
            recommended: false
        }
    ];

    return (
        <div className="premium-page container">
            <div className="premium-header">
                <h1>{t('premium.title')}</h1>
                <p>{t('premium.subtitle')}</p>
            </div>

            <div className="plans-grid">
                {plans.map((plan, i) => (
                    <motion.div
                        key={i}
                        className={`plan-card ${plan.recommended ? 'recommended' : ''} ${expandedPlan === i ? 'is-expanded' : ''}`}
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                    >
                        {plan.recommended && <div className="badge">{t('premium.best_value')}</div>}
                        <h2>{plan.name}</h2>
                        <div className="price">{plan.price}<span>{plan.period}</span></div>

                        <ul className="features-list">
                            {plan.features.map((f, j) => (
                                <li key={j} className="feature-item">
                                    <span className="feature-label">{f.label}</span>
                                    {expandedPlan === i && (
                                        <motion.p
                                            className="feature-detail"
                                            initial={{ opacity: 0, height: 0 }}
                                            animate={{ opacity: 1, height: 'auto' }}
                                        >
                                            {t(`premium.details.${f.id}`)}
                                        </motion.p>
                                    )}
                                </li>
                            ))}
                        </ul>

                        <button
                            className="details-toggle-btn"
                            onClick={() => setExpandedPlan(expandedPlan === i ? null : i)}
                        >
                            {expandedPlan === i ? t('premium.details.hide') : t('premium.details.label')}
                            <span className={`arrow ${expandedPlan === i ? 'up' : 'down'}`}>▾</span>
                        </button>

                        <button
                            className="subscribe-btn"
                            onClick={() => {
                                setIsPremium(true);
                                alert('Premium Activated! (Demo Mode)');
                            }}
                        >
                            {t('premium.subscribe')}
                        </button>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Premium;
