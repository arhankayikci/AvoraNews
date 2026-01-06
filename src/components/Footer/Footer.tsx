'use client';

import Link from 'next/link';
import { useApp } from '@/context/AppContext';
import styles from './Footer.module.css';

export default function Footer() {
    const { language } = useApp();

    const labels = {
        platform: language === 'tr' ? 'Platform' : language === 'zh' ? '平台' : 'Platform',
        markets: language === 'tr' ? 'Piyasalar' : language === 'zh' ? '市场' : 'Markets',
        analysis: language === 'tr' ? 'Analiz' : language === 'zh' ? '分析' : 'Analysis',
        reports: language === 'tr' ? 'Raporlar' : language === 'zh' ? '报告' : 'Reports',
        company: language === 'tr' ? 'Şirket' : language === 'zh' ? '公司' : 'Company',
        about: language === 'tr' ? 'Hakkımızda' : language === 'zh' ? '关于我们' : 'About',
        methodology: language === 'tr' ? 'Metodoloji' : language === 'zh' ? '方法论' : 'Methodology',
        contact: language === 'tr' ? 'İletişim' : language === 'zh' ? '联系我们' : 'Contact',
        legal: language === 'tr' ? 'Yasal' : language === 'zh' ? '法律' : 'Legal',
        privacy: language === 'tr' ? 'Gizlilik' : language === 'zh' ? '隐私' : 'Privacy',
        terms: language === 'tr' ? 'Kullanım Şartları' : language === 'zh' ? '使用条款' : 'Terms',
        copyright: language === 'tr' ? 'Tüm hakları saklıdır.' : language === 'zh' ? '版权所有' : 'All rights reserved.',
    };

    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.grid}>
                    {/* Logo & Description */}
                    <div className={styles.brand}>
                        <Link href="/" className={styles.logo}>AvoraHub</Link>
                        <p className={styles.description}>
                            {language === 'tr'
                                ? 'Küresel hammadde piyasaları için profesyonel istihbarat platformu.'
                                : language === 'zh'
                                    ? '全球原材料市场专业情报平台。'
                                    : 'Professional intelligence platform for global raw materials markets.'}
                        </p>
                    </div>

                    {/* Platform Links */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>{labels.platform}</h4>
                        <Link href="/markets" className={styles.link}>{labels.markets}</Link>
                        <Link href="/analysis" className={styles.link}>{labels.analysis}</Link>
                        <Link href="/reports" className={styles.link}>{labels.reports}</Link>
                    </div>

                    {/* Company Links */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>{labels.company}</h4>
                        <Link href="/about" className={styles.link}>{labels.about}</Link>
                        <Link href="/methodology" className={styles.link}>{labels.methodology}</Link>
                        <Link href="/contact" className={styles.link}>{labels.contact}</Link>
                    </div>

                    {/* Legal Links */}
                    <div className={styles.column}>
                        <h4 className={styles.columnTitle}>{labels.legal}</h4>
                        <Link href="/privacy" className={styles.link}>{labels.privacy}</Link>
                        <Link href="/terms" className={styles.link}>{labels.terms}</Link>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <span>© 2026 AvoraHub. {labels.copyright}</span>
                </div>
            </div>
        </footer>
    );
}
