'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { FileText, Download, Calendar, Lock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

const reports = [
    {
        id: 'r1',
        title: { tr: 'Haftalık Kritik Mineraller Raporu', en: 'Weekly Critical Minerals Report', zh: '每周关键矿物报告' },
        date: '2026-01-05',
        type: 'weekly',
        premium: false,
    },
    {
        id: 'r2',
        title: { tr: 'Lityum Piyasası Q4 Değerlendirmesi', en: 'Lithium Market Q4 Review', zh: '锂市场第四季度评估' },
        date: '2026-01-03',
        type: 'quarterly',
        premium: true,
    },
    {
        id: 'r3',
        title: { tr: 'Tedarik Zinciri Risk Analizi', en: 'Supply Chain Risk Analysis', zh: '供应链风险分析' },
        date: '2026-01-02',
        type: 'special',
        premium: true,
    },
    {
        id: 'r4',
        title: { tr: 'Bakır Talebi: 2026 Tahminleri', en: 'Copper Demand: 2026 Forecasts', zh: '铜需求：2026年预测' },
        date: '2026-01-01',
        type: 'forecast',
        premium: false,
    },
    {
        id: 'r5',
        title: { tr: 'Nadir Toprak Elementleri Ülke Bazlı Analiz', en: 'Rare Earth Elements Country Analysis', zh: '稀土元素国家分析' },
        date: '2025-12-28',
        type: 'analysis',
        premium: true,
    },
];

export default function ReportsPage() {
    const { language } = useApp();

    const title = language === 'tr' ? 'Raporlar' : language === 'zh' ? '报告' : 'Reports';
    const subtitle = language === 'tr' ? 'Kurumsal düzeyde piyasa raporları' :
        language === 'zh' ? '机构级市场报告' : 'Institutional-grade market reports';

    const typeLabels: Record<string, Record<string, string>> = {
        weekly: { tr: 'Haftalık', en: 'Weekly', zh: '每周' },
        quarterly: { tr: 'Çeyreklik', en: 'Quarterly', zh: '季度' },
        special: { tr: 'Özel', en: 'Special', zh: '特别' },
        forecast: { tr: 'Tahmin', en: 'Forecast', zh: '预测' },
        analysis: { tr: 'Analiz', en: 'Analysis', zh: '分析' },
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

                    <div className={styles.list}>
                        {reports.map((report) => (
                            <div key={report.id} className={styles.card}>
                                <div className={styles.cardIcon}>
                                    <FileText size={24} strokeWidth={1.5} />
                                </div>
                                <div className={styles.cardContent}>
                                    <div className={styles.cardMeta}>
                                        <span className={styles.type}>{typeLabels[report.type][language]}</span>
                                        <span className={styles.date}>
                                            <Calendar size={12} />
                                            {new Date(report.date).toLocaleDateString(
                                                language === 'zh' ? 'zh-CN' : language === 'en' ? 'en-US' : 'tr-TR',
                                                { year: 'numeric', month: 'short', day: 'numeric' }
                                            )}
                                        </span>
                                        {report.premium && (
                                            <span className={styles.premium}>
                                                <Lock size={10} />
                                                Premium
                                            </span>
                                        )}
                                    </div>
                                    <h3 className={styles.cardTitle}>
                                        {report.title[language as keyof typeof report.title]}
                                    </h3>
                                </div>
                                <button className={styles.downloadBtn} disabled={report.premium}>
                                    <Download size={18} strokeWidth={1.5} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
