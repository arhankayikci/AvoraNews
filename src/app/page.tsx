'use client';

import { useState, useEffect } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import FeaturedBanner from '@/components/Featured/FeaturedBanner';
import CategoryGrid from '@/components/CategoryGrid/CategoryGrid';
import MarketMovers from '@/components/Signals/MarketMovers';
import SignalsWidget from '@/components/Signals/SignalsWidget';
import MostRead from '@/components/Sidebar/MostRead';
import PolicyWatch from '@/components/Sidebar/PolicyWatch';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function Home() {
    const { language } = useApp();
    const [stories, setStories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const res = await fetch(`/api/news?limit=10&lang=${language}`);
                if (res.ok) {
                    const data = await res.json();
                    if (data.stories && data.stories.length > 0) {
                        setStories(data.stories);
                    }
                }
            } catch (error) {
                console.error('Failed to fetch news:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchNews();
    }, [language]);

    const labels = {
        markets: language === 'tr' ? 'Piyasa Hareketleri' : language === 'zh' ? '市场动态' : 'Market Movements',
        calculators: language === 'tr' ? 'Hesaplayıcılar' : language === 'zh' ? '计算器' : 'Calculators',
        evBattery: language === 'tr' ? 'EV Batarya Maliyet' : language === 'zh' ? '电动车电池成本' : 'EV Battery Cost',
        supplyRisk: language === 'tr' ? 'Tedarik Risk Skoru' : language === 'zh' ? '供应风险评分' : 'Supply Risk Score',
        priceAlert: language === 'tr' ? 'Fiyat Uyarı Ayarla' : language === 'zh' ? '设置价格提醒' : 'Set Price Alert',
        viewAll: language === 'tr' ? 'Tümünü Gör' : language === 'zh' ? '查看全部' : 'View All',
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                {/* Market Movers - Full Width Prominent Section */}
                <section className={styles.marketSection}>
                    <div className={styles.marketContainer}>
                        <div className={styles.marketHeader}>
                            <h2 className={styles.marketTitle}>{labels.markets}</h2>
                            <a href="/markets" className={styles.viewAllLink}>{labels.viewAll} →</a>
                        </div>
                        <MarketMovers variant="horizontal" />
                    </div>
                </section>

                {/* Main Content */}
                <div className={styles.container}>
                    <div className={styles.layout}>
                        {/* Left Sidebar */}
                        <aside className={styles.sidebarLeft}>
                            <SignalsWidget />

                            {/* Calculators Widget */}
                            <div className={styles.calcWidget}>
                                <h3 className={styles.calcTitle}>{labels.calculators}</h3>
                                <div className={styles.calcList}>
                                    <a href="/calculators/ev-battery" className={styles.calcItem}>
                                        <span className={styles.calcIcon}>⚡</span>
                                        <span>{labels.evBattery}</span>
                                    </a>
                                    <a href="/calculators/supply-risk" className={styles.calcItem}>
                                        <span className={styles.calcIcon}>📊</span>
                                        <span>{labels.supplyRisk}</span>
                                    </a>
                                    <a href="/calculators/price-alert" className={styles.calcItem}>
                                        <span className={styles.calcIcon}>🔔</span>
                                        <span>{labels.priceAlert}</span>
                                    </a>
                                </div>
                            </div>
                        </aside>

                        {/* Main Content */}
                        <div className={styles.content}>
                            <FeaturedBanner stories={stories.slice(0, 4)} />
                            <CategoryGrid stories={stories} />
                        </div>

                        {/* Right Sidebar */}
                        <aside className={styles.sidebarRight}>
                            <MostRead />
                            <PolicyWatch />
                        </aside>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
