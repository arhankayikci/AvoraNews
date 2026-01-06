'use client';

import Link from 'next/link';
import { Zap, TrendingUp, TrendingDown, AlertCircle, FileText } from 'lucide-react';
import { signals, Signal, intelligenceStories } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './SignalsWidget.module.css';

function getSignalIcon(type: Signal['type']) {
    switch (type) {
        case 'price': return TrendingUp;
        case 'volume': return TrendingUp;
        case 'policy': return FileText;
        case 'supply': return AlertCircle;
        case 'demand': return TrendingDown;
        default: return Zap;
    }
}

function formatTime(date: Date, language: string): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 0) {
        return language === 'en' ? `${diffHours}h` : language === 'zh' ? `${diffHours}小时` : `${diffHours}s`;
    }
    return language === 'en' ? `${diffMinutes}m` : language === 'zh' ? `${diffMinutes}分钟` : `${diffMinutes}dk`;
}

// Map signals to related news story IDs
function getRelatedNewsId(signal: Signal): string {
    // Match by material
    if (signal.material) {
        const relatedStory = intelligenceStories.find(s => s.material === signal.material);
        if (relatedStory) return relatedStory.id;
    }
    // Default to first story
    return '1';
}

export default function SignalsWidget() {
    const { language } = useApp();

    const title = language === 'tr' ? 'Sinyaller' : language === 'zh' ? '信号' : 'Signals';

    const getSignalTitle = (signal: Signal) => {
        if (language === 'en' && signal.titleEn) return signal.titleEn;
        if (language === 'zh' && signal.titleZh) return signal.titleZh;
        return signal.title;
    };

    return (
        <div className={styles.widget}>
            <h3 className={styles.title}>{title}</h3>
            <ul className={styles.list}>
                {signals.slice(0, 4).map((signal) => {
                    const Icon = getSignalIcon(signal.type);
                    const newsId = getRelatedNewsId(signal);
                    return (
                        <li key={signal.id}>
                            <Link href={`/news/${newsId}`} className={styles.item}>
                                <div className={styles.iconWrapper}>
                                    <Icon size={14} strokeWidth={1.5} />
                                </div>
                                <div className={styles.content}>
                                    <p className={styles.text}>{getSignalTitle(signal)}</p>
                                    <span className={styles.time}>{formatTime(signal.timestamp, language)}</span>
                                </div>
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
