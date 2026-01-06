'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type Language = 'tr' | 'en' | 'zh';

interface AppContextType {
    theme: Theme;
    toggleTheme: () => void;
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
    tr: {
        // Header
        'search': 'Ara',
        'menu': 'Menü',
        'signIn': 'Giriş Yap',
        'subscribe': 'Abone Ol',
        // Sections
        'aiSelection': 'AI Seçimi',
        'aiAnalysis': 'AI Analizi',
        'importanceScore': 'Önem Skoru',
        'readTime': 'dk okuma',
        'readers': 'okuyucu',
        'stories': 'haber',
        // Time categories
        'lastHour': 'Son Saatlik',
        'liveUpdate': 'Canlı güncelleme',
        'today': 'Bugün',
        'within24h': '24 saat içinde',
        'thisWeek': 'Bu Hafta',
        'last7days': 'Son 7 gün',
        // Categories
        'aiCategorizedNews': 'AI Kategorize Haberler',
        'organizedByAI': 'Yapay zeka tarafından zaman ve önem sırasına göre düzenlendi',
        'materialAnalysis': 'Materyal Bazlı Analiz',
        'aiRanking': 'AI Sıralama',
        'importance': 'Önem',
        // Sidebar
        'signals': 'Sinyaller',
        'marketMovers': 'Piyasa Hareketleri',
        'aiAnomalies': 'AI Anomalileri',
        'mostRead': 'En Çok Okunanlar',
        'policyWatch': 'Ticaret & Politika Takibi',
        'regionalFocus': 'Bölge Odağı',
        // Impacts
        'bullish': 'Yükseliş',
        'bearish': 'Düşüş',
        'neutral': 'Nötr',
        // Severity
        'high': 'Yüksek',
        'medium': 'Orta',
        'low': 'Düşük',
        // Status
        'upcoming': 'Yaklaşan',
        'active': 'Aktif',
        'passed': 'Geçmiş',
        // Detail page
        'backToHome': 'Ana Sayfa',
        'shareArticle': 'Paylaş',
        'relatedStories': 'İlgili Haberler',
        'whyThisMatters': 'Bu Neden Önemli',
        // Misc
        'latestIntelligence': 'Son İstihbarat',
        'keyMaterials': 'Günün Önemli Materyalleri',
    },
    en: {
        // Header
        'search': 'Search',
        'menu': 'Menu',
        'signIn': 'Sign In',
        'subscribe': 'Subscribe',
        // Sections
        'aiSelection': 'AI Selection',
        'aiAnalysis': 'AI Analysis',
        'importanceScore': 'Importance Score',
        'readTime': 'min read',
        'readers': 'readers',
        'stories': 'stories',
        // Time categories
        'lastHour': 'Last Hour',
        'liveUpdate': 'Live update',
        'today': 'Today',
        'within24h': 'Within 24 hours',
        'thisWeek': 'This Week',
        'last7days': 'Last 7 days',
        // Categories
        'aiCategorizedNews': 'AI Categorized News',
        'organizedByAI': 'Organized by AI based on time and importance',
        'materialAnalysis': 'Material-Based Analysis',
        'aiRanking': 'AI Ranking',
        'importance': 'Importance',
        // Sidebar
        'signals': 'Signals',
        'marketMovers': 'Market Movers',
        'aiAnomalies': 'AI Anomalies',
        'mostRead': 'Most Read',
        'policyWatch': 'Trade & Policy Watch',
        'regionalFocus': 'Regional Focus',
        // Impacts
        'bullish': 'Bullish',
        'bearish': 'Bearish',
        'neutral': 'Neutral',
        // Severity
        'high': 'High',
        'medium': 'Medium',
        'low': 'Low',
        // Status
        'upcoming': 'Upcoming',
        'active': 'Active',
        'passed': 'Passed',
        // Detail page
        'backToHome': 'Home',
        'shareArticle': 'Share',
        'relatedStories': 'Related Stories',
        'whyThisMatters': 'Why This Matters',
        // Misc
        'latestIntelligence': 'Latest Intelligence',
        'keyMaterials': 'Today\'s Key Materials',
    },
    zh: {
        // Header
        'search': '搜索',
        'menu': '菜单',
        'signIn': '登录',
        'subscribe': '订阅',
        // Sections
        'aiSelection': 'AI精选',
        'aiAnalysis': 'AI分析',
        'importanceScore': '重要性评分',
        'readTime': '分钟阅读',
        'readers': '读者',
        'stories': '新闻',
        // Time categories
        'lastHour': '最近一小时',
        'liveUpdate': '实时更新',
        'today': '今天',
        'within24h': '24小时内',
        'thisWeek': '本周',
        'last7days': '最近7天',
        // Categories
        'aiCategorizedNews': 'AI分类新闻',
        'organizedByAI': '基于时间和重要性由AI组织',
        'materialAnalysis': '材料分析',
        'aiRanking': 'AI排名',
        'importance': '重要性',
        // Sidebar
        'signals': '信号',
        'marketMovers': '市场动态',
        'aiAnomalies': 'AI异常',
        'mostRead': '最多阅读',
        'policyWatch': '贸易政策观察',
        'regionalFocus': '区域焦点',
        // Impacts
        'bullish': '看涨',
        'bearish': '看跌',
        'neutral': '中性',
        // Severity
        'high': '高',
        'medium': '中',
        'low': '低',
        // Status
        'upcoming': '即将到来',
        'active': '进行中',
        'passed': '已过期',
        // Detail page
        'backToHome': '首页',
        'shareArticle': '分享',
        'relatedStories': '相关新闻',
        'whyThisMatters': '为什么重要',
        // Misc
        'latestIntelligence': '最新情报',
        'keyMaterials': '今日重要材料',
    },
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [theme, setTheme] = useState<Theme>('light');
    const [language, setLanguage] = useState<Language>('tr');

    useEffect(() => {
        // Load saved preferences
        const savedTheme = localStorage.getItem('avorahub-theme') as Theme;
        const savedLang = localStorage.getItem('avorahub-lang') as Language;

        if (savedTheme) setTheme(savedTheme);
        if (savedLang) setLanguage(savedLang);
    }, []);

    useEffect(() => {
        // Apply theme to document
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('avorahub-theme', theme);
    }, [theme]);

    useEffect(() => {
        // Save language preference
        localStorage.setItem('avorahub-lang', language);
        document.documentElement.setAttribute('lang', language);
    }, [language]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const t = (key: string): string => {
        return translations[language][key] || key;
    };

    return (
        <AppContext.Provider value={{ theme, toggleTheme, language, setLanguage, t }}>
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
