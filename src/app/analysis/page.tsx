'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import Link from 'next/link';
import { FileText, TrendingUp, Globe, Calendar } from 'lucide-react';
import { intelligenceStories, materialLabels, materialLabelsEn, materialLabelsZh, elementSymbols } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function AnalysisPage() {
    const { language } = useApp();

    const title = language === 'tr' ? 'Analiz' : language === 'zh' ? '分析' : 'Analysis';
    const subtitle = language === 'tr' ? 'Derinlemesine piyasa analizleri' :
        language === 'zh' ? '深度市场分析' : 'In-depth market analysis';

    const getMaterialLabel = (material: string) => {
        const mat = material as keyof typeof materialLabels;
        if (language === 'en') return materialLabelsEn[mat];
        if (language === 'zh') return materialLabelsZh[mat];
        return materialLabels[mat];
    };

    const getHeadline = (story: typeof intelligenceStories[0]) => {
        if (language === 'en' && story.headlineEn) return story.headlineEn;
        if (language === 'zh' && story.headlineZh) return story.headlineZh;
        return story.headline;
    };

    const getInsight = (story: typeof intelligenceStories[0]) => {
        if (language === 'en' && story.insightEn) return story.insightEn;
        if (language === 'zh' && story.insightZh) return story.insightZh;
        return story.insight;
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>{title}</h1>
                        <p className={styles.subtitle}>{subtitle}</p>
                    </header>

                    <div className={styles.grid}>
                        {intelligenceStories.slice(0, 6).map((story) => (
                            <Link key={story.id} href={`/news/${story.id}`} className={styles.card}>
                                <div className={styles.cardMeta}>
                                    <span className={styles.symbol}>{elementSymbols[story.material]}</span>
                                    <span className={styles.material}>{getMaterialLabel(story.material)}</span>
                                    {story.region && (
                                        <span className={styles.region}>
                                            <Globe size={12} />
                                            {story.region}
                                        </span>
                                    )}
                                </div>
                                <h3 className={styles.cardTitle}>{getHeadline(story)}</h3>
                                <p className={styles.cardText}>{getInsight(story)}</p>
                                <div className={styles.cardFooter}>
                                    <span className={styles.readTime}>
                                        <FileText size={14} />
                                        {story.readTime} {language === 'tr' ? 'dk' : language === 'zh' ? '分钟' : 'min'}
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
