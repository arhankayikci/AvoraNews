'use client';

import { FileText, Calendar } from 'lucide-react';
import { policyWatch, PolicyItem } from '@/data/intelligence';
import styles from './PolicyWatch.module.css';

const statusLabels = {
    upcoming: 'Yaklaşan',
    active: 'Aktif',
    passed: 'Geçmiş',
};

function formatDate(date: Date): string {
    const options: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    return date.toLocaleDateString('tr-TR', options);
}

export default function PolicyWatch() {
    return (
        <div className={styles.widget}>
            <div className={styles.header}>
                <FileText size={14} strokeWidth={2} className={styles.icon} />
                <h3 className={styles.title}>Ticaret & Politika Takibi</h3>
            </div>
            <ul className={styles.list}>
                {policyWatch.map((item: PolicyItem) => (
                    <li key={item.id} className={styles.item}>
                        <div className={styles.dateBlock}>
                            <Calendar size={12} strokeWidth={1.5} />
                            <span>{formatDate(item.date)}</span>
                        </div>
                        <p className={styles.text}>{item.title}</p>
                        <div className={styles.meta}>
                            <span className={styles.region}>{item.region}</span>
                            <span className={`${styles.status} ${styles[item.status]}`}>
                                {statusLabels[item.status]}
                            </span>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
