'use client';

import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Calculator, Battery, Zap } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

// Current commodity prices (mock)
const basePrices = {
    lithium: 14200, // $/ton
    cobalt: 33000,
    nickel: 16890,
    manganese: 1800,
    graphite: 950,
};

export default function EVBatteryCalculator() {
    const { language } = useApp();
    const [batterySize, setBatterySize] = useState(60); // kWh
    const [chemistry, setChemistry] = useState<'nmc811' | 'lfp' | 'nca'>('nmc811');

    // Material requirements per kWh for different chemistries
    const materialRequirements = {
        nmc811: { lithium: 0.8, cobalt: 0.3, nickel: 4.5, manganese: 0.4, graphite: 8.5 },
        lfp: { lithium: 0.6, cobalt: 0, nickel: 0, manganese: 0, graphite: 7.5 },
        nca: { lithium: 0.9, cobalt: 0.9, nickel: 5.2, manganese: 0, graphite: 8.0 },
    };

    const labels = {
        title: language === 'tr' ? 'EV Batarya Maliyet Hesaplayıcı' :
            language === 'zh' ? '电动车电池成本计算器' : 'EV Battery Cost Calculator',
        subtitle: language === 'tr' ? 'Hammadde maliyetlerini hesaplayın' :
            language === 'zh' ? '计算原材料成本' : 'Calculate raw material costs',
        batterySize: language === 'tr' ? 'Batarya Kapasitesi (kWh)' :
            language === 'zh' ? '电池容量 (kWh)' : 'Battery Capacity (kWh)',
        chemistry: language === 'tr' ? 'Batarya Kimyası' :
            language === 'zh' ? '电池化学类型' : 'Battery Chemistry',
        materialCosts: language === 'tr' ? 'Hammadde Maliyetleri' :
            language === 'zh' ? '原材料成本' : 'Material Costs',
        totalCost: language === 'tr' ? 'Toplam Hammadde Maliyeti' :
            language === 'zh' ? '原材料总成本' : 'Total Material Cost',
    };

    const materialLabels = {
        lithium: language === 'tr' ? 'Lityum' : language === 'zh' ? '锂' : 'Lithium',
        cobalt: language === 'tr' ? 'Kobalt' : language === 'zh' ? '钴' : 'Cobalt',
        nickel: language === 'tr' ? 'Nikel' : language === 'zh' ? '镍' : 'Nickel',
        manganese: language === 'tr' ? 'Manganez' : language === 'zh' ? '锰' : 'Manganese',
        graphite: language === 'tr' ? 'Grafit' : language === 'zh' ? '石墨' : 'Graphite',
    };

    const req = materialRequirements[chemistry];
    const costs = {
        lithium: (req.lithium * batterySize * basePrices.lithium) / 1000,
        cobalt: (req.cobalt * batterySize * basePrices.cobalt) / 1000,
        nickel: (req.nickel * batterySize * basePrices.nickel) / 1000,
        manganese: (req.manganese * batterySize * basePrices.manganese) / 1000,
        graphite: (req.graphite * batterySize * basePrices.graphite) / 1000,
    };

    const totalCost = Object.values(costs).reduce((a, b) => a + b, 0);

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <Battery size={32} strokeWidth={1.5} className={styles.icon} />
                        <h1 className={styles.title}>{labels.title}</h1>
                        <p className={styles.subtitle}>{labels.subtitle}</p>
                    </header>

                    <div className={styles.calculator}>
                        <div className={styles.inputs}>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.batterySize}</label>
                                <input
                                    type="number"
                                    value={batterySize}
                                    onChange={(e) => setBatterySize(Number(e.target.value))}
                                    className={styles.input}
                                    min={10}
                                    max={200}
                                />
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label}>{labels.chemistry}</label>
                                <select
                                    value={chemistry}
                                    onChange={(e) => setChemistry(e.target.value as 'nmc811' | 'lfp' | 'nca')}
                                    className={styles.select}
                                >
                                    <option value="nmc811">NMC 811</option>
                                    <option value="lfp">LFP (LiFePO4)</option>
                                    <option value="nca">NCA</option>
                                </select>
                            </div>
                        </div>

                        <div className={styles.results}>
                            <h3 className={styles.resultsTitle}>{labels.materialCosts}</h3>
                            <ul className={styles.costList}>
                                {Object.entries(costs).map(([material, cost]) => (
                                    cost > 0 && (
                                        <li key={material} className={styles.costItem}>
                                            <span>{materialLabels[material as keyof typeof materialLabels]}</span>
                                            <span className={styles.costValue}>${cost.toFixed(2)}</span>
                                        </li>
                                    )
                                ))}
                            </ul>

                            <div className={styles.total}>
                                <span>{labels.totalCost}</span>
                                <span className={styles.totalValue}>${totalCost.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
