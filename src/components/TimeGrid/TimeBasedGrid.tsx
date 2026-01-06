'use client';

import Link from 'next/link';
import { Clock, Calendar, CalendarDays, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { IntelligenceStory, materialLabels, materialLabelsEn, materialLabelsZh, elementSymbols } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './TimeBasedGrid.module.css';

interface TimeBasedGridProps {
    stories: IntelligenceStory[];
}

type TimeCategory = 'hourly' | 'daily' | 'weekly';

interface CategorizedStories {
    hourly: IntelligenceStory[];
    daily: IntelligenceStory[];
    weekly: IntelligenceStory[];
}

function categorizeByTime(stories: IntelligenceStory[]): CategorizedStories {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    const hourly: IntelligenceStory[] = [];
    const daily: IntelligenceStory[] = [];
    const weekly: IntelligenceStory[] = [];

    stories.forEach(story => {
        if (story.publishedAt >= oneHourAgo) {
            hourly.push(story);
        } else if (story.publishedAt >= oneDayAgo) {
            daily.push(story);
        } else if (story.publishedAt >= oneWeekAgo) {
            weekly.push(story);
        }
    });

    if (hourly.length === 0 && stories.length > 0) hourly.push(stories[0]);
    if (daily.length === 0 && stories.length > 1) daily.push(...stories.slice(1, 4));
    if (weekly.length === 0 && stories.length > 4) weekly.push(...stories.slice(4, 7));

    return { hourly, daily, weekly };
}

function StoryCard({ story, language }: { story: IntelligenceStory; language: string }) {
    const ImpactIcon = story.impact === 'bullish' ? TrendingUp :
        story.impact === 'bearish' ? TrendingDown : Minus;

    const getHeadline = () => {
        if (language === 'en' && story.headlineEn) return story.headlineEn;
        if (language === 'zh' && story.headlineZh) return story.headlineZh;
        return story.headline;
    };

    const getInsight = () => {
        if (language === 'en' && story.insightEn) return story.insightEn;
        if (language === 'zh' && story.insightZh) return story.insightZh;
        return story.insight;
    };

    const getMaterialLabel = () => {
        if (language === 'en') return materialLabelsEn[story.material];
        if (language === 'zh') return materialLabelsZh[story.material];
        return materialLabels[story.material];
    };

    return (
        <Link href={`/news/${story.id}`} className={styles.card}>
            <div className={styles.cardHeader}>
                <span className={styles.cardSymbol}>{elementSymbols[story.material]}</span>
                <span className={styles.cardMaterial}>{getMaterialLabel()}</span>
                <span className={`${styles.cardImpact} ${styles[story.impact]}`}>
                    <ImpactIcon size={12} strokeWidth={2} />
                </span>
            </div>
            <h4 className={styles.cardHeadline}>{getHeadline()}</h4>
            <p className={styles.cardInsight}>{getInsight()}</p>
            <div className={styles.cardFooter}>
                <span className={styles.cardTime}>{story.readTime} dk</span>
            </div>
        </Link>
    );
}

export default function TimeBasedGrid({ stories }: TimeBasedGridProps) {
    const { t, language } = useApp();
    const categorized = categorizeByTime(stories);

    const categoryConfig = {
        hourly: {
            icon: Clock,
            label: t('lastHour'),
            sublabel: t('liveUpdate'),
        },
        daily: {
            icon: Calendar,
            label: t('today'),
            sublabel: t('within24h'),
        },
        weekly: {
            icon: CalendarDays,
            label: t('thisWeek'),
            sublabel: t('last7days'),
        },
    };

    return (
        <section className={styles.grid}>
            <div className={styles.header}>
                <h2 className={styles.headerTitle}>{t('latestIntelligence')}</h2>
            </div>

            <div className={styles.categories}>
                {(Object.keys(categoryConfig) as TimeCategory[]).map((category) => {
                    const config = categoryConfig[category];
                    const Icon = config.icon;
                    const categoryStories = categorized[category];

                    return (
                        <div key={category} className={styles.category}>
                            <div className={styles.categoryHeader}>
                                <div className={styles.categoryIcon}>
                                    <Icon size={16} strokeWidth={1.5} />
                                </div>
                                <div className={styles.categoryInfo}>
                                    <h3 className={styles.categoryLabel}>{config.label}</h3>
                                    <span className={styles.categorySublabel}>{config.sublabel}</span>
                                </div>
                                <span className={styles.categoryCount}>{categoryStories.length}</span>
                            </div>
                            <div className={styles.categoryContent}>
                                {categoryStories.slice(0, 3).map((story) => (
                                    <StoryCard key={story.id} story={story} language={language} />
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
