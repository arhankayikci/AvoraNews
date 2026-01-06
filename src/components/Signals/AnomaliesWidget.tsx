'use client';

import { anomalies, materialLabels } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './AnomaliesWidget.module.css';

export default function AnomaliesWidget() {
    const { t, language } = useApp();

    const severityLabels = {
        high: t('high'),
        medium: t('medium'),
        low: t('low'),
    };

    const title = language === 'tr' ? 'Dikkat Çekenler' : language === 'zh' ? '关注点' : 'Noteworthy';

    return (
        <div className={styles.widget}>
            <h3 className={styles.title}>{title}</h3>
            <ul className={styles.list}>
                {anomalies.map((anomaly) => (
                    <li key={anomaly.id} className={`${styles.item} ${styles[anomaly.severity]}`}>
                        <div className={styles.severity}>{severityLabels[anomaly.severity]}</div>
                        <p className={styles.text}>{anomaly.title}</p>
                        {anomaly.material && (
                            <span className={styles.material}>{materialLabels[anomaly.material]}</span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
