'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, Minus, Activity } from 'lucide-react';
import { marketMovers, materialLabels, materialLabelsEn, materialLabelsZh, elementSymbols } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import { getSocket, disconnectSocket } from '@/lib/socket';
import styles from './MarketMovers.module.css';

interface MarketMoversProps {
    variant?: 'vertical' | 'horizontal';
}

interface MarketData {
    id: string;
    material: keyof typeof materialLabels;
    price: number;
    change: number; // used to calculate changePercent
    changePercent: number; // calculated or provided
    trend: 'up' | 'down' | 'stable';
    symbol: string;
}

export default function MarketMovers({ variant = 'vertical' }: MarketMoversProps) {
    const { language } = useApp();
    const [data, setData] = useState<any[]>(marketMovers);
    const [isConnected, setIsConnected] = useState(false);

    useEffect(() => {
        const socket = getSocket();

        const onConnect = () => setIsConnected(true);
        const onDisconnect = () => setIsConnected(false);
        const onMarketUpdate = (updatedMaterials: any[]) => {
            // Map the simple socket data structure to our component's expected format if needed
            // But for now, we assume the socket server sends compatible data or we merge it
            // The socket server sends { symbol, name, price, trend, change }
            // modifying generating code to match props better would be good, but here we adapt:

            const formattedData = updatedMaterials.map((m: any, index: number) => {
                const original = marketMovers.find(om => elementSymbols[om.material] === m.symbol) || marketMovers[index];
                return {
                    ...original,
                    price: m.price,
                    changePercent: m.change || 0,
                    trend: m.change > 0 ? 'up' : m.change < 0 ? 'down' : 'stable',
                };
            });
            setData(formattedData);
        };

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);
        socket.on('market-update', onMarketUpdate);

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('market-update', onMarketUpdate);
            // disconnectSocket(); // Keep connection alive for other components
        };
    }, []);

    const getMaterialLabel = (material: keyof typeof materialLabels) => {
        if (language === 'en') return materialLabelsEn[material];
        if (language === 'zh') return materialLabelsZh[material];
        return materialLabels[material];
    };

    const title = language === 'tr' ? 'Piyasa Hareketleri' : language === 'zh' ? '市场动态' : 'Market Movements';

    if (variant === 'horizontal') {
        return (
            <div className={styles.horizontal}>
                {isConnected && (
                    <div className={styles.liveIndicator}>
                        <div className={styles.liveDot}></div>
                        <span>LIVE</span>
                    </div>
                )}
                {data.map((mover) => {
                    const TrendIcon = mover.trend === 'up' ? TrendingUp :
                        mover.trend === 'down' ? TrendingDown : Minus;
                    const isPositive = mover.changePercent > 0;
                    const isNegative = mover.changePercent < 0;

                    const materialKey = mover.material as keyof typeof elementSymbols;

                    return (
                        <div key={mover.id} className={styles.hCard}>
                            <div className={styles.hTop}>
                                <span className={styles.hSymbol}>{elementSymbols[materialKey]}</span>
                                <span className={styles.hMaterial}>{getMaterialLabel(materialKey)}</span>
                            </div>
                            <div className={styles.hPrice}>
                                ${mover.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <div className={`${styles.hChange} ${isPositive ? styles.positive : isNegative ? styles.negative : ''}`}>
                                <TrendIcon size={14} strokeWidth={2} />
                                <span>{isPositive ? '+' : ''}{mover.changePercent.toFixed(2)}%</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        );
    }

    return (
        <div className={styles.widget}>
            <div className={styles.headerRow}>
                <h3 className={styles.title}>{title}</h3>
                {isConnected && <Activity size={14} className={styles.liveIcon} />}
            </div>
            <ul className={styles.list}>
                {data.map((mover) => {
                    const TrendIcon = mover.trend === 'up' ? TrendingUp :
                        mover.trend === 'down' ? TrendingDown : Minus;
                    const isPositive = mover.changePercent > 0;
                    const isNegative = mover.changePercent < 0;

                    const materialKey = mover.material as keyof typeof elementSymbols;

                    return (
                        <li key={mover.id} className={styles.item}>
                            <span className={styles.symbol}>{elementSymbols[materialKey]}</span>
                            <div className={styles.material}>
                                {getMaterialLabel(materialKey)}
                            </div>
                            <div className={styles.price}>
                                ${mover.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </div>
                            <div className={`${styles.change} ${isPositive ? styles.positive : isNegative ? styles.negative : ''}`}>
                                <TrendIcon size={12} strokeWidth={2} />
                                <span>{isPositive ? '+' : ''}{mover.changePercent.toFixed(2)}%</span>
                            </div>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}
