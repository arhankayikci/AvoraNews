'use client';

import Link from 'next/link';
import { Layers, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { IntelligenceStory, materialLabels, Material } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './CategoryGrid.module.css';

interface CategoryGridProps {
    stories: IntelligenceStory[];
}

interface MaterialGroup {
    material: Material;
    stories: IntelligenceStory[];
}

function groupByMaterial(stories: IntelligenceStory[]): MaterialGroup[] {
    const groups = new Map<Material, IntelligenceStory[]>();

    stories.forEach(story => {
        const existing = groups.get(story.material) || [];
        existing.push(story);
        groups.set(story.material, existing);
    });

    return Array.from(groups.entries())
        .map(([material, stories]) => ({
            material,
            stories,
        }))
        .sort((a, b) => b.stories.length - a.stories.length);
}

export default function CategoryGrid({ stories }: CategoryGridProps) {
    const { t } = useApp();
    const groups = groupByMaterial(stories);

    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.headerTitle}>{t('materialAnalysis')}</h2>
            </div>

            <div className={styles.grid}>
                {groups.map((group) => {
                    const topStory = group.stories[0];
                    const ImpactIcon = topStory.impact === 'bullish' ? TrendingUp :
                        topStory.impact === 'bearish' ? TrendingDown : Minus;

                    return (
                        <Link key={group.material} href={`/news/${topStory.id}`} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <h3 className={styles.materialName}>{materialLabels[group.material]}</h3>
                                <span className={styles.storyCount}>{group.stories.length} {t('stories')}</span>
                            </div>

                            <div className={styles.cardContent}>
                                <div className={styles.topStory}>
                                    <span className={`${styles.impactBadge} ${styles[topStory.impact]}`}>
                                        <ImpactIcon size={12} strokeWidth={2} />
                                    </span>
                                    <p className={styles.storyHeadline}>{topStory.headline}</p>
                                </div>

                                {group.stories.length > 1 && (
                                    <div className={styles.moreStories}>
                                        {group.stories.slice(1, 3).map((story) => (
                                            <div key={story.id} className={styles.miniStory}>
                                                <span className={styles.miniDot} />
                                                <span className={styles.miniText}>{story.headline}</span>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Link>
                    );
                })}
            </div>
        </section>
    );
}
