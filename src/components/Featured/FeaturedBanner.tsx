'use client';

import Link from 'next/link';
import { TrendingUp, TrendingDown, Clock, ChevronRight, ChevronLeft, Globe, Minus } from 'lucide-react';
import { useState } from 'react';
import { IntelligenceStory, materialLabels, materialLabelsEn, materialLabelsZh, impactLabels, impactLabelsEn, impactLabelsZh, elementSymbols } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './FeaturedBanner.module.css';

interface FeaturedBannerProps {
    stories: IntelligenceStory[];
}

export default function FeaturedBanner({ stories }: FeaturedBannerProps) {
    const { t, language } = useApp();
    const [activeIndex, setActiveIndex] = useState(0);
    const featuredStories = stories.slice(0, 4);
    const activeStory = featuredStories[activeIndex];

    // Get translated content
    const getHeadline = (story: IntelligenceStory) => {
        if (language === 'en' && story.headlineEn) return story.headlineEn;
        if (language === 'zh' && story.headlineZh) return story.headlineZh;
        return story.headline;
    };

    const getInsight = (story: IntelligenceStory) => {
        if (language === 'en' && story.insightEn) return story.insightEn;
        if (language === 'zh' && story.insightZh) return story.insightZh;
        return story.insight;
    };

    const getWhyThisMatters = (story: IntelligenceStory) => {
        if (language === 'en' && story.whyThisMattersEn) return story.whyThisMattersEn;
        if (language === 'zh' && story.whyThisMattersZh) return story.whyThisMattersZh;
        return story.whyThisMatters;
    };

    const getMaterialLabel = (material: IntelligenceStory['material']) => {
        if (language === 'en') return materialLabelsEn[material];
        if (language === 'zh') return materialLabelsZh[material];
        return materialLabels[material];
    };

    const getImpactLabel = (impact: IntelligenceStory['impact']) => {
        if (language === 'en') return impactLabelsEn[impact];
        if (language === 'zh') return impactLabelsZh[impact];
        return impactLabels[impact];
    };

    const ImpactIcon = activeStory.impact === 'bullish' ? TrendingUp :
        activeStory.impact === 'bearish' ? TrendingDown : Minus;

    const nextSlide = () => {
        setActiveIndex((prev) => (prev + 1) % featuredStories.length);
    };

    const prevSlide = () => {
        setActiveIndex((prev) => (prev - 1 + featuredStories.length) % featuredStories.length);
    };

    return (
        <section className={styles.banner}>
            {/* Main Featured Story */}
            <Link href={`/news/${activeStory.id}`} className={styles.mainStory}>
                <div className={styles.storyMeta}>
                    <span className={styles.materialTag}>
                        <span className={styles.elementSymbol}>{elementSymbols[activeStory.material]}</span>
                        {getMaterialLabel(activeStory.material)}
                    </span>
                    <span className={`${styles.impact} ${styles[activeStory.impact]}`}>
                        <ImpactIcon size={14} strokeWidth={2} />
                        {getImpactLabel(activeStory.impact)}
                    </span>
                    {activeStory.region && (
                        <span className={styles.region}>
                            <Globe size={12} strokeWidth={1.5} />
                            {activeStory.region}
                        </span>
                    )}
                </div>

                <h1 className={styles.headline}>{getHeadline(activeStory)}</h1>
                <p className={styles.insight}>{getInsight(activeStory)}</p>

                {getWhyThisMatters(activeStory) && (
                    <div className={styles.highlight}>
                        <p>{getWhyThisMatters(activeStory)}</p>
                    </div>
                )}

                <div className={styles.storyFooter}>
                    <span className={styles.readTime}>
                        <Clock size={14} strokeWidth={1.5} />
                        {activeStory.readTime} {t('readTime')}
                    </span>
                </div>
            </Link>

            {/* Navigation */}
            <div className={styles.navigation}>
                <button onClick={prevSlide} className={styles.navButton} aria-label="Previous">
                    <ChevronLeft size={18} strokeWidth={2} />
                </button>

                <div className={styles.indicators}>
                    {featuredStories.map((_, index) => (
                        <button
                            key={index}
                            className={`${styles.indicator} ${index === activeIndex ? styles.active : ''}`}
                            onClick={() => setActiveIndex(index)}
                            aria-label={`Story ${index + 1}`}
                        />
                    ))}
                </div>

                <button onClick={nextSlide} className={styles.navButton} aria-label="Next">
                    <ChevronRight size={18} strokeWidth={2} />
                </button>
            </div>

            {/* Thumbnail Navigation */}
            <div className={styles.thumbnails}>
                {featuredStories.map((story, index) => (
                    <button
                        key={story.id}
                        className={`${styles.thumbnail} ${index === activeIndex ? styles.activeThumbnail : ''}`}
                        onClick={() => setActiveIndex(index)}
                    >
                        <div className={styles.thumbHeader}>
                            <span className={styles.thumbSymbol}>{elementSymbols[story.material]}</span>
                            <span className={styles.thumbMaterial}>{getMaterialLabel(story.material)}</span>
                        </div>
                        <span className={styles.thumbHeadline}>{getHeadline(story)}</span>
                    </button>
                ))}
            </div>
        </section>
    );
}
