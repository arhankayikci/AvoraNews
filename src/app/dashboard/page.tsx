'use client';

import Header from '@/components/Header/Header';
import Link from 'next/link';
import { User, Bell, Bookmark, Settings, TrendingUp, TrendingDown, Eye } from 'lucide-react';
import { intelligenceStories, elementSymbols, materialLabels, materialLabelsEn, materialLabelsZh } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

// Mock user data
const userData = {
    name: 'Ahmet Yılmaz',
    email: 'ahmet@company.com',
    company: 'Global Commodities Trading',
    watchlist: ['lithium', 'copper', 'nickel'],
    alerts: 3,
};

export default function DashboardPage() {
    const { language } = useApp();

    const title = language === 'tr' ? 'Kontrol Paneli' : language === 'zh' ? '控制面板' : 'Dashboard';

    const labels = {
        welcome: language === 'tr' ? 'Hoş geldiniz' : language === 'zh' ? '欢迎' : 'Welcome',
        watchlist: language === 'tr' ? 'Takip Listesi' : language === 'zh' ? '关注列表' : 'Watchlist',
        alerts: language === 'tr' ? 'Uyarılar' : language === 'zh' ? '提醒' : 'Alerts',
        saved: language === 'tr' ? 'Kayıtlı Haberler' : language === 'zh' ? '已保存新闻' : 'Saved Stories',
        recentActivity: language === 'tr' ? 'Son Aktivite' : language === 'zh' ? '最近活动' : 'Recent Activity',
        settings: language === 'tr' ? 'Ayarlar' : language === 'zh' ? '设置' : 'Settings',
    };

    const getMaterialLabel = (material: string) => {
        const mat = material as keyof typeof materialLabels;
        if (language === 'en') return materialLabelsEn[mat];
        if (language === 'zh') return materialLabelsZh[mat];
        return materialLabels[mat];
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <div className={styles.userInfo}>
                            <div className={styles.avatar}>
                                <User size={24} strokeWidth={1.5} />
                            </div>
                            <div>
                                <h1 className={styles.title}>{labels.welcome}, {userData.name}</h1>
                                <p className={styles.subtitle}>{userData.company}</p>
                            </div>
                        </div>
                        <Link href="/settings" className={styles.settingsBtn}>
                            <Settings size={18} strokeWidth={1.5} />
                            {labels.settings}
                        </Link>
                    </header>

                    <div className={styles.grid}>
                        {/* Watchlist */}
                        <section className={styles.card}>
                            <div className={styles.cardHeader}>
                                <Eye size={18} strokeWidth={1.5} />
                                <h2>{labels.watchlist}</h2>
                            </div>
                            <div className={styles.watchlist}>
                                {userData.watchlist.map((material) => (
                                    <div key={material} className={styles.watchItem}>
                                        <span className={styles.watchSymbol}>
                                            {elementSymbols[material as keyof typeof elementSymbols]}
                                        </span>
                                        <span className={styles.watchName}>{getMaterialLabel(material)}</span>
                                        <span className={styles.watchChange}>
                                            <TrendingUp size={14} />
                                            +2.3%
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </section>

                        {/* Alerts */}
                        <section className={styles.card}>
                            <div className={styles.cardHeader}>
                                <Bell size={18} strokeWidth={1.5} />
                                <h2>{labels.alerts}</h2>
                                <span className={styles.badge}>{userData.alerts}</span>
                            </div>
                            <div className={styles.alertsList}>
                                <div className={styles.alertItem}>
                                    <span className={styles.alertDot} />
                                    <span>{language === 'tr' ? 'Lityum fiyatı %5 düştü' : 'Lithium price dropped 5%'}</span>
                                </div>
                                <div className={styles.alertItem}>
                                    <span className={styles.alertDot} />
                                    <span>{language === 'tr' ? 'Yeni politika haberi: Şili' : 'New policy news: Chile'}</span>
                                </div>
                                <div className={styles.alertItem}>
                                    <span className={styles.alertDot} />
                                    <span>{language === 'tr' ? 'Bakır arz uyarısı' : 'Copper supply alert'}</span>
                                </div>
                            </div>
                        </section>

                        {/* Saved Stories */}
                        <section className={`${styles.card} ${styles.wide}`}>
                            <div className={styles.cardHeader}>
                                <Bookmark size={18} strokeWidth={1.5} />
                                <h2>{labels.saved}</h2>
                            </div>
                            <div className={styles.savedList}>
                                {intelligenceStories.slice(0, 3).map((story) => (
                                    <Link key={story.id} href={`/news/${story.id}`} className={styles.savedItem}>
                                        <span className={styles.savedSymbol}>
                                            {elementSymbols[story.material]}
                                        </span>
                                        <span className={styles.savedTitle}>
                                            {language === 'en' && story.headlineEn ? story.headlineEn : story.headline}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    </div>
                </div>
            </main>
        </>
    );
}
