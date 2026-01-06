'use client';

import { Globe, ChevronRight } from 'lucide-react';
import { regionalFocus, RegionalData } from '@/data/intelligence';
import styles from './RegionalFocus.module.css';

export default function RegionalFocus() {
    return (
        <div className={styles.widget}>
            <div className={styles.header}>
                <Globe size={14} strokeWidth={2} className={styles.icon} />
                <h3 className={styles.title}>Bölge Odağı</h3>
            </div>
            <ul className={styles.list}>
                {regionalFocus.map((region: RegionalData) => (
                    <li key={region.id} className={styles.item}>
                        <div className={styles.region}>{region.region}</div>
                        <p className={styles.headline}>{region.headline}</p>
                        <div className={styles.footer}>
                            <span className={styles.stories}>{region.stories} haber</span>
                            <ChevronRight size={14} strokeWidth={1.5} className={styles.arrow} />
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
