'use client';

import { TrendingUp, TrendingDown, Minus, Clock } from 'lucide-react';
import { IntelligenceStory, materialLabels, impactLabels } from '@/data/intelligence';
import styles from './HeroStory.module.css';

interface HeroStoryProps {
    story: IntelligenceStory;
}

function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 24) {
        return `${Math.floor(diffHours / 24)} gün önce`;
    }
    if (diffHours > 0) {
        return `${diffHours} saat önce`;
    }
    return `${diffMinutes} dk önce`;
}

export default function HeroStory({ story }: HeroStoryProps) {
    const ImpactIcon = story.impact === 'bullish' ? TrendingUp :
        story.impact === 'bearish' ? TrendingDown : Minus;

    return (
        <article className={styles.hero}>
            {/* Meta row */}
            <div className={styles.meta}>
                <span className={styles.materialTag}>
                    {materialLabels[story.material]}
                </span>
                <span className={`${styles.impact} ${styles[story.impact]}`}>
                    <ImpactIcon size={14} strokeWidth={2} />
                    {impactLabels[story.impact]}
                </span>
                <span className={styles.time}>
                    <Clock size={14} strokeWidth={1.5} />
                    {formatTimeAgo(story.publishedAt)}
                </span>
            </div>

            {/* Headline */}
            <h1 className={styles.headline}>
                {story.headline}
            </h1>

            {/* Insight */}
            <p className={styles.insight}>
                {story.insight}
            </p>

            {/* Visual placeholder - would be chart or image */}
            <div className={styles.visual}>
                <div className={styles.visualInner}>
                    <div className={styles.chartPlaceholder}>
                        <svg viewBox="0 0 400 120" className={styles.chartSvg}>
                            <defs>
                                <linearGradient id="heroGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                                    <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
                                    <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                                </linearGradient>
                            </defs>
                            <path
                                d="M0,80 Q50,60 100,70 T200,50 T300,65 T400,30"
                                fill="none"
                                stroke="var(--accent)"
                                strokeWidth="2"
                            />
                            <path
                                d="M0,80 Q50,60 100,70 T200,50 T300,65 T400,30 L400,120 L0,120 Z"
                                fill="url(#heroGradient)"
                            />
                        </svg>
                        <div className={styles.chartLabel}>
                            {materialLabels[story.material]} Fiyat Hareketi
                        </div>
                    </div>
                </div>
            </div>

            {/* Why This Matters */}
            {story.whyThisMatters && (
                <div className={styles.whyMatters}>
                    <span className={styles.whyLabel}>Bu neden önemli</span>
                    <p className={styles.whyText}>{story.whyThisMatters}</p>
                </div>
            )}

            {/* Read more */}
            <div className={styles.footer}>
                <span className={styles.readTime}>{story.readTime} dk okuma</span>
                {story.views && (
                    <span className={styles.views}>
                        {story.views.toLocaleString()} okuyucu
                    </span>
                )}
            </div>
        </article>
    );
}
