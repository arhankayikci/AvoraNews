'use client';

import Link from 'next/link';
import { Eye } from 'lucide-react';
import { prioritizeContent } from '@/lib/ai-prioritization';
import { materialLabels, materialLabelsEn, materialLabelsZh, elementSymbols } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './MostRead.module.css';

export default function MostRead() {
    const { language } = useApp();
    const { mostRead } = prioritizeContent();

    const title = language === 'tr' ? 'En Çok Okunanlar' : language === 'zh' ? '热门阅读' : 'Most Read';

    const getMaterialLabel = (material: keyof typeof materialLabels) => {
        if (language === 'en') return materialLabelsEn[material];
        if (language === 'zh') return materialLabelsZh[material];
        return materialLabels[material];
    };

    const getHeadline = (story: { headline: string; headlineEn?: string; headlineZh?: string }) => {
        if (language === 'en' && story.headlineEn) return story.headlineEn;
        if (language === 'zh' && story.headlineZh) return story.headlineZh;
        return story.headline;
    };

    return (
        <div className={styles.widget}>
            <div className={styles.header}>
                <Eye size={14} strokeWidth={2} className={styles.icon} />
                <h3 className={styles.title}>{title}</h3>
            </div>
            <ol className={styles.list}>
                {mostRead.map((story, index) => (
                    <li key={story.id}>
                        <Link href={`/news/${story.id}`} className={styles.item}>
                            <span className={styles.rank}>{String(index + 1).padStart(2, '0')}</span>
                            <div className={styles.content}>
                                <p className={styles.headline}>{getHeadline(story)}</p>
                                <div className={styles.meta}>
                                    <span className={styles.symbol}>{elementSymbols[story.material]}</span>
                                    <span className={styles.material}>{getMaterialLabel(story.material)}</span>
                                </div>
                            </div>
                        </Link>
                    </li>
                ))}
            </ol>
        </div>
    );
}
