'use client';

import Link from 'next/link';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { IntelligenceStory, materialLabels } from '@/data/intelligence';
import styles from './IntelligenceCard.module.css';

interface IntelligenceCardProps {
    story: IntelligenceStory;
    variant?: 'default' | 'compact';
}

function formatTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor(diffMs / (1000 * 60));

    if (diffHours > 24) {
        return `${Math.floor(diffHours / 24)}g`;
    }
    if (diffHours > 0) {
        return `${diffHours}s`;
    }
    return `${diffMinutes}dk`;
}

export default function IntelligenceCard({ story, variant = 'default' }: IntelligenceCardProps) {
    const ImpactIcon = story.impact === 'bullish' ? TrendingUp :
        story.impact === 'bearish' ? TrendingDown : Minus;

    return (
        <Link href={`/news/${story.id}`} className={`${styles.card} ${styles[variant]}`}>
            <div className={styles.content}>
                {/* Meta */}
                <div className={styles.meta}>
                    <span className={styles.materialTag}>
                        {materialLabels[story.material]}
                    </span>
                    <span className={`${styles.impact} ${styles[story.impact]}`}>
                        <ImpactIcon size={12} strokeWidth={2} />
                    </span>
                    <span className={styles.time}>
                        {formatTimeAgo(story.publishedAt)}
                    </span>
                </div>

                {/* Headline */}
                <h3 className={styles.headline}>
                    {story.headline}
                </h3>

                {/* Insight */}
                <p className={styles.insight}>
                    {story.insight}
                </p>

                {/* Footer */}
                <div className={styles.footer}>
                    {story.region && (
                        <span className={styles.region}>{story.region}</span>
                    )}
                    <span className={styles.readTime}>{story.readTime} dk</span>
                </div>
            </div>
        </Link>
    );
}
