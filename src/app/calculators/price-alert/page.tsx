'use client';

import { useState } from 'react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Bell, TrendingUp, TrendingDown } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function PriceAlertCalculator() {
    const { language } = useApp();
    const [material, setMaterial] = useState('lithium');
    const [alertType, setAlertType] = useState<'above' | 'below'>('above');
    const [targetPrice, setTargetPrice] = useState(15000);

    const labels = {
        title: language === 'tr' ? 'Fiyat Uyarı Ayarla' :
            language === 'zh' ? '设置价格提醒' : 'Set Price Alert',
        subtitle: language === 'tr' ? 'Hedef fiyata ulaşıldığında bildirim alın' :
            language === 'zh' ? '达到目标价格时收到通知' : 'Get notified when target price is reached',
        material: language === 'tr' ? 'Materyal' : language === 'zh' ? '材料' : 'Material',
        alertType: language === 'tr' ? 'Uyarı Tipi' : language === 'zh' ? '提醒类型' : 'Alert Type',
        above: language === 'tr' ? 'Üzerine Çıktığında' : language === 'zh' ? '高于' : 'When Above',
        below: language === 'tr' ? 'Altına Düştüğünde' : language === 'zh' ? '低于' : 'When Below',
        targetPrice: language === 'tr' ? 'Hedef Fiyat ($/ton)' : language === 'zh' ? '目标价格 ($/吨)' : 'Target Price ($/ton)',
        currentPrice: language === 'tr' ? 'Mevcut Fiyat' : language === 'zh' ? '当前价格' : 'Current Price',
        difference: language === 'tr' ? 'Fark' : language === 'zh' ? '差异' : 'Difference',
        createAlert: language === 'tr' ? 'Uyarı Oluştur' : language === 'zh' ? '创建提醒' : 'Create Alert',
        loginRequired: language === 'tr' ? 'Uyarı oluşturmak için giriş yapın' :
            language === 'zh' ? '登录以创建提醒' : 'Sign in to create alerts',
    };

    const currentPrices: Record<string, number> = {
        lithium: 14200, cobalt: 33000, nickel: 16890, copper: 9234, gold: 2156
    };

    const materialOptions = [
        { value: 'lithium', label: language === 'tr' ? 'Lityum' : 'Lithium' },
        { value: 'cobalt', label: language === 'tr' ? 'Kobalt' : 'Cobalt' },
        { value: 'nickel', label: language === 'tr' ? 'Nikel' : 'Nickel' },
        { value: 'copper', label: language === 'tr' ? 'Bakır' : 'Copper' },
        { value: 'gold', label: language === 'tr' ? 'Altın' : 'Gold' },
    ];

    const currentPrice = currentPrices[material] || 0;
    const difference = targetPrice - currentPrice;
    const percentDiff = ((difference / currentPrice) * 100).toFixed(2);

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <Bell size={32} strokeWidth={1.5} className={styles.icon} />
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
                                <label className={styles.label}>{labels.alertType}</label>
                                <div className={styles.toggleGroup}>
                                    <button
                                        className={`${styles.toggleBtn} ${alertType === 'above' ? styles.active : ''}`}
                                        onClick={() => setAlertType('above')}
                                    >
                                        <TrendingUp size={16} />
                                        {labels.above}
                                    </button>
                                    <button
                                        className={`${styles.toggleBtn} ${alertType === 'below' ? styles.active : ''}`}
                                        onClick={() => setAlertType('below')}
                                    >
                                        <TrendingDown size={16} />
                                        {labels.below}
                                    </button>
                                </div>
                            </div>

                            <div className={styles.field}>
                                <label className={styles.label}>{labels.targetPrice}</label>
                                <input
                                    type="number"
                                    value={targetPrice}
                                    onChange={(e) => setTargetPrice(Number(e.target.value))}
                                    className={styles.input}
                                />
                            </div>
                        </div>

                        <div className={styles.comparison}>
                            <div className={styles.compRow}>
                                <span>{labels.currentPrice}</span>
                                <span className={styles.priceValue}>${currentPrice.toLocaleString()}</span>
                            </div>
                            <div className={styles.compRow}>
                                <span>{labels.targetPrice}</span>
                                <span className={styles.priceValue}>${targetPrice.toLocaleString()}</span>
                            </div>
                            <div className={`${styles.compRow} ${styles.diffRow}`}>
                                <span>{labels.difference}</span>
                                <span className={`${styles.diffValue} ${difference >= 0 ? styles.positive : styles.negative}`}>
                                    {difference >= 0 ? '+' : ''}{difference.toLocaleString()} ({percentDiff}%)
                                </span>
                            </div>
                        </div>

                        <button className={styles.createBtn}>{labels.createAlert}</button>
                        <p className={styles.note}>{labels.loginRequired}</p>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
