'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { TrendingUp, TrendingDown, Minus, BarChart3, Globe } from 'lucide-react';
import { marketMovers, materialLabels, materialLabelsEn, materialLabelsZh, elementSymbols, Material } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function MarketsPage() {
    const { language, t } = useApp();

    const getMaterialLabel = (material: Material) => {
        if (language === 'en') return materialLabelsEn[material];
        if (language === 'zh') return materialLabelsZh[material];
        return materialLabels[material];
    };

    const title = language === 'tr' ? 'Piyasalar' : language === 'zh' ? '市场' : 'Markets';
    const subtitle = language === 'tr' ? 'Gerçek zamanlı hammadde fiyatları' :
        language === 'zh' ? '实时原材料价格' : 'Real-time raw material prices';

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
                        {marketMovers.map((item) => {
                            const TrendIcon = item.trend === 'up' ? TrendingUp :
                                item.trend === 'down' ? TrendingDown : Minus;

                            return (
                                <div key={item.id} className={styles.card}>
                                    <div className={styles.cardHeader}>
                                        <span className={styles.symbol}>{elementSymbols[item.material]}</span>
                                        <span className={styles.name}>{getMaterialLabel(item.material)}</span>
                                    </div>

                                    <div className={styles.price}>
                                        ${item.price.toLocaleString()}
                                    </div>

                                    <div className={`${styles.change} ${styles[item.trend]}`}>
                                        <TrendIcon size={16} strokeWidth={2} />
                                        <span>{item.change > 0 ? '+' : ''}{item.change.toFixed(2)}</span>
                                        <span className={styles.percent}>
                                            ({item.changePercent > 0 ? '+' : ''}{item.changePercent.toFixed(2)}%)
                                        </span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>
                            <BarChart3 size={20} strokeWidth={1.5} />
                            {language === 'tr' ? 'Piyasa Özeti' : language === 'zh' ? '市场概览' : 'Market Overview'}
                        </h2>
                        <p className={styles.sectionText}>
                            {language === 'tr'
                                ? 'Küresel hammadde piyasaları arz endişeleri ve artan talep baskısı altında dalgalı seyir izliyor.'
                                : language === 'zh'
                                    ? '全球原材料市场在供应担忧和需求增长压力下波动。'
                                    : 'Global raw materials markets remain volatile amid supply concerns and growing demand pressure.'}
                        </p>
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
