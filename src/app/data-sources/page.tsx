'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Database, Globe, Clock, Shield } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function DataSourcesPage() {
    const { language } = useApp();

    const content = {
        title: language === 'tr' ? 'Veri Kaynakları' : language === 'zh' ? '数据来源' : 'Data Sources',
        subtitle: language === 'tr' ? 'Güvenilir küresel kaynaklardan gerçek zamanlı veri' :
            language === 'zh' ? '来自可靠全球来源的实时数据' : 'Real-time data from trusted global sources',
        categories: [
            {
                icon: 'exchange',
                title: language === 'tr' ? 'Borsalar' : language === 'zh' ? '交易所' : 'Exchanges',
                sources: ['London Metal Exchange (LME)', 'Shanghai Futures Exchange', 'CME Group', 'ICE'],
            },
            {
                icon: 'agency',
                title: language === 'tr' ? 'Ajanslar' : language === 'zh' ? '机构' : 'Agencies',
                sources: ['Reuters', 'Bloomberg', 'S&P Global Platts', 'Argus Media'],
            },
            {
                icon: 'gov',
                title: language === 'tr' ? 'Resmi Kaynaklar' : language === 'zh' ? '官方来源' : 'Government Sources',
                sources: ['USGS', 'European Commission', 'IEA', 'World Bank'],
            },
            {
                icon: 'research',
                title: language === 'tr' ? 'Araştırma' : language === 'zh' ? '研究' : 'Research',
                sources: ['Wood Mackenzie', 'CRU Group', 'Benchmark Minerals', 'Roskill'],
            },
        ],
        features: language === 'tr' ? [
            { icon: Clock, label: 'Gerçek zamanlı güncellemeler' },
            { icon: Globe, label: '50+ ülke kapsamı' },
            { icon: Shield, label: 'Doğrulanmış veriler' },
            { icon: Database, label: '15 yıllık geçmiş veri' },
        ] : language === 'zh' ? [
            { icon: Clock, label: '实时更新' },
            { icon: Globe, label: '覆盖50+国家' },
            { icon: Shield, label: '验证数据' },
            { icon: Database, label: '15年历史数据' },
        ] : [
            { icon: Clock, label: 'Real-time updates' },
            { icon: Globe, label: '50+ country coverage' },
            { icon: Shield, label: 'Verified data' },
            { icon: Database, label: '15 years historical data' },
        ],
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <Database size={40} strokeWidth={1.5} className={styles.icon} />
                        <h1 className={styles.title}>{content.title}</h1>
                        <p className={styles.subtitle}>{content.subtitle}</p>
                    </header>

                    <div className={styles.features}>
                        {content.features.map((f, i) => (
                            <div key={i} className={styles.feature}>
                                <f.icon size={20} strokeWidth={1.5} />
                                <span>{f.label}</span>
                            </div>
                        ))}
                    </div>

                    <div className={styles.categories}>
                        {content.categories.map((cat, i) => (
                            <div key={i} className={styles.category}>
                                <h3 className={styles.categoryTitle}>{cat.title}</h3>
                                <ul className={styles.sourceList}>
                                    {cat.sources.map((source, j) => (
                                        <li key={j} className={styles.source}>{source}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
