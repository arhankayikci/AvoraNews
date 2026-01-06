'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function AboutPage() {
    const { language } = useApp();

    const content = {
        title: language === 'tr' ? 'Hakkımızda' : language === 'zh' ? '关于我们' : 'About Us',
        subtitle: language === 'tr' ? 'Küresel hammadde istihbaratının geleceği' :
            language === 'zh' ? '全球原材料情报的未来' : 'The future of global raw materials intelligence',
        mission: {
            title: language === 'tr' ? 'Misyonumuz' : language === 'zh' ? '我们的使命' : 'Our Mission',
            text: language === 'tr'
                ? 'AvoraHub, kritik mineraller ve hammadde piyasalarında kurumsal düzeyde istihbarat sağlayarak yatırımcıların, analistlerin ve politika yapıcıların piyasadan önce pozisyon almasını sağlar.'
                : language === 'zh'
                    ? 'AvoraHub为关键矿物和原材料市场提供机构级情报，帮助投资者、分析师和政策制定者在市场之前定位。'
                    : 'AvoraHub provides institutional-grade intelligence for critical minerals and raw materials markets, enabling investors, analysts, and policymakers to position before the market.',
        },
        values: language === 'tr'
            ? ['Veri Odaklı Analiz', 'Gerçek Zamanlı İstihbarat', 'Kurumsal Kalite', 'Küresel Kapsam']
            : language === 'zh'
                ? ['数据驱动分析', '实时情报', '机构品质', '全球覆盖']
                : ['Data-Driven Analysis', 'Real-Time Intelligence', 'Institutional Quality', 'Global Coverage'],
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

                    <section className={styles.section}>
                        <h2 className={styles.sectionTitle}>{content.mission.title}</h2>
                        <p className={styles.text}>{content.mission.text}</p>
                    </section>

                    <section className={styles.valuesSection}>
                        {content.values.map((value, i) => (
                            <div key={i} className={styles.valueCard}>
                                <span className={styles.valueNumber}>0{i + 1}</span>
                                <span className={styles.valueText}>{value}</span>
                            </div>
                        ))}
                    </section>
                </div>
            </main>
            <Footer />
        </>
    );
}
