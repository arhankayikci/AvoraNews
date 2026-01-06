'use client';

import { useEffect, useState } from 'react';
import { intelligenceStories, materialLabels, Material } from '@/data/intelligence';
import { useApp } from '@/context/AppContext';
import styles from './NewsTicker.module.css';

// Periodic table symbols for materials
const elementSymbols: Partial<Record<Material, string>> = {
    'lithium': 'Li',
    'copper': 'Cu',
    'nickel': 'Ni',
    'cobalt': 'Co',
    'rare-earths': 'RE',
    'iron-ore': 'Fe',
    'aluminum': 'Al',
    'zinc': 'Zn',
    'gold': 'Au',
    'silver': 'Ag',
    'platinum': 'Pt',
    'palladium': 'Pd',
    'uranium': 'U',
    'natural-gas': 'NG',
    'crude-oil': 'Oil',
};

export default function NewsTicker() {
    const { language } = useApp();
    const [isPaused, setIsPaused] = useState(false);

    // Get top stories for ticker
    const tickerStories = intelligenceStories.slice(0, 6);

    // Duplicate for seamless loop
    const allItems = [...tickerStories, ...tickerStories];

    return (
        <div
            className={styles.ticker}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
        >
            <div className={styles.label}>
                {language === 'tr' ? 'SON DAKİKA' : language === 'zh' ? '快讯' : 'BREAKING'}
            </div>
            <div className={styles.track}>
                <div className={`${styles.content} ${isPaused ? styles.paused : ''}`}>
                    {allItems.map((story, index) => (
                        <a
                            key={`${story.id}-${index}`}
                            href={`/news/${story.id}`}
                            className={styles.item}
                        >
                            <span className={styles.symbol}>{elementSymbols[story.material] || '●'}</span>
                            <span className={styles.headline}>{story.headline}</span>
                        </a>
                    ))}
                </div>
            </div>
        </div>
    );
}
