'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function MethodologyPage() {
    const { language } = useApp();

    const content = {
        title: language === 'tr' ? 'Metodoloji' : language === 'zh' ? '方法论' : 'Methodology',
        subtitle: language === 'tr' ? 'Veriden istihbarata dönüşüm süreci' :
            language === 'zh' ? '从数据到情报的转化流程' : 'From data to intelligence transformation',
        sections: language === 'tr' ? [
            { title: 'Veri Toplama', desc: 'Küresel kaynaklardan gerçek zamanlı veri akışı: borsalar, hükümet açıklamaları, endüstri raporları.' },
            { title: 'Filtreleme', desc: 'Hammadde piyasalarıyla ilgisiz içerik otomatik olarak elenir.' },
            { title: 'Analiz', desc: 'Her haber tedarik, talep, jeopolitik risk ve volatilite açısından skorlanır.' },
            { title: 'Önceliklendirme', desc: 'İstihbarat önem skoruna göre sıralanır ve kategorize edilir.' },
        ] : language === 'zh' ? [
            { title: '数据采集', desc: '来自全球来源的实时数据：交易所、政府公告、行业报告。' },
            { title: '过滤', desc: '与原材料市场无关的内容自动排除。' },
            { title: '分析', desc: '每条新闻在供应、需求、地缘政治风险和波动性方面进行评分。' },
            { title: '优先排序', desc: '情报按重要性得分排序和分类。' },
        ] : [
            { title: 'Data Collection', desc: 'Real-time data from global sources: exchanges, government announcements, industry reports.' },
            { title: 'Filtering', desc: 'Content unrelated to raw materials markets is automatically excluded.' },
            { title: 'Analysis', desc: 'Each news item is scored for supply, demand, geopolitical risk, and volatility.' },
            { title: 'Prioritization', desc: 'Intelligence is ranked and categorized by importance score.' },
        ],
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>{content.title}</h1>
                        <p className={styles.subtitle}>{content.subtitle}</p>
                    </header>

                    <div className={styles.steps}>
                        {content.sections.map((section, i) => (
                            <div key={i} className={styles.step}>
                                <div className={styles.stepNumber}>{i + 1}</div>
                                <div className={styles.stepContent}>
                                    <h3 className={styles.stepTitle}>{section.title}</h3>
                                    <p className={styles.stepDesc}>{section.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
