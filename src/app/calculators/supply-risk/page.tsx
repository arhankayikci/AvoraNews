'use client';

import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { ShieldAlert, AlertTriangle, Info } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function SupplyRiskCalculator() {
    const { language } = useApp();
    const [material, setMaterial] = useState('lithium');
    const [region, setRegion] = useState('global');

    const labels = {
        title: language === 'tr' ? 'Tedarik Riski Hesaplayıcı' :
            language === 'zh' ? '供应风险计算器' : 'Supply Risk Calculator',
        subtitle: language === 'tr' ? 'Materyal tedarik zinciri risk değerlendirmesi' :
            language === 'zh' ? '材料供应链风险评估' : 'Material supply chain risk assessment',
        material: language === 'tr' ? 'Materyal' : language === 'zh' ? '材料' : 'Material',
        region: language === 'tr' ? 'Bölge' : language === 'zh' ? '地区' : 'Region',
        riskScore: language === 'tr' ? 'Risk Skoru' : language === 'zh' ? '风险评分' : 'Risk Score',
        factors: language === 'tr' ? 'Risk Faktörleri' : language === 'zh' ? '风险因素' : 'Risk Factors',
    };

    const materialOptions = [
        { value: 'lithium', label: language === 'tr' ? 'Lityum' : 'Lithium' },
        { value: 'cobalt', label: language === 'tr' ? 'Kobalt' : 'Cobalt' },
        { value: 'nickel', label: language === 'tr' ? 'Nikel' : 'Nickel' },
        { value: 'copper', label: language === 'tr' ? 'Bakır' : 'Copper' },
        { value: 'rare-earth', label: language === 'tr' ? 'Nadir Toprak' : 'Rare Earth' },
    ];

    const regionOptions = [
        { value: 'global', label: language === 'tr' ? 'Küresel' : 'Global' },
        { value: 'asia', label: language === 'tr' ? 'Asya' : 'Asia' },
        { value: 'europe', label: language === 'tr' ? 'Avrupa' : 'Europe' },
        { value: 'americas', label: language === 'tr' ? 'Amerika' : 'Americas' },
    ];

    // Mock risk calculation
    const riskScores: Record<string, number> = {
        'lithium': 72, 'cobalt': 85, 'nickel': 58, 'copper': 45, 'rare-earth': 91
    };
    const baseScore = riskScores[material] || 50;
    const regionModifier = region === 'asia' ? 10 : region === 'europe' ? -5 : 0;
    const finalScore = Math.min(100, Math.max(0, baseScore + regionModifier));

    const riskLevel = finalScore >= 80 ? 'high' : finalScore >= 50 ? 'medium' : 'low';
    const riskLabels = {
        high: language === 'tr' ? 'Yüksek Risk' : 'High Risk',
        medium: language === 'tr' ? 'Orta Risk' : 'Medium Risk',
        low: language === 'tr' ? 'Düşük Risk' : 'Low Risk',
    };

    const riskFactors = language === 'tr' ? [
        { factor: 'Coğrafi Konsantrasyon', value: material === 'rare-earth' ? 95 : material === 'cobalt' ? 80 : 60 },
        { factor: 'Politik İstikrarsızlık', value: region === 'asia' ? 70 : 40 },
        { factor: 'Çevresel Düzenleme', value: 55 },
        { factor: 'Talep Büyümesi', value: material === 'lithium' ? 85 : 65 },
    ] : [
        { factor: 'Geographic Concentration', value: material === 'rare-earth' ? 95 : material === 'cobalt' ? 80 : 60 },
        { factor: 'Political Instability', value: region === 'asia' ? 70 : 40 },
        { factor: 'Environmental Regulation', value: 55 },
        { factor: 'Demand Growth', value: material === 'lithium' ? 85 : 65 },
    ];

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <ShieldAlert size={32} strokeWidth={1.5} className={styles.icon} />
                        <h1 className={styles.title}>{labels.title}</h1>
                        <p className={styles.subtitle}>{labels.subtitle}</p>
                    </header>

                    <div className={styles.calculator}>
                        <div className={styles.inputs}>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.material}</label>
                                <select value={material} onChange={(e) => setMaterial(e.target.value)} className={styles.select}>
                                    {materialOptions.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label}>{labels.region}</label>
                                <select value={region} onChange={(e) => setRegion(e.target.value)} className={styles.select}>
                                    {regionOptions.map(opt => (
                                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className={styles.scoreSection}>
                            <div className={styles.scoreLabel}>{labels.riskScore}</div>
                            <div className={`${styles.score} ${styles[riskLevel]}`}>
                                {finalScore}
                            </div>
                            <div className={`${styles.riskBadge} ${styles[riskLevel]}`}>
                                {riskLabels[riskLevel]}
                            </div>
                        </div>

                        <div className={styles.factors}>
                            <h3 className={styles.factorsTitle}>{labels.factors}</h3>
                            {riskFactors.map((f, i) => (
                                <div key={i} className={styles.factorRow}>
                                    <span>{f.factor}</span>
                                    <div className={styles.factorBar}>
                                        <div className={styles.factorFill} style={{ width: `${f.value}%` }} />
                                    </div>
                                    <span className={styles.factorValue}>{f.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
