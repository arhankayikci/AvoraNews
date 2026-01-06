/**
 * AvoraHub AI Brain Configuration
 * Global Raw Materials Intelligence Platform
 * 
 * Core responsibility:
 * - Understand global agenda
 * - Filter material-relevant developments  
 * - Convert information into intelligence
 * - Continuously optimize content and layout
 */

// Intelligence Scoring Thresholds
export const SCORING_CONFIG = {
    supplyImpact: { min: 0, max: 100, threshold: 60 },
    demandImpact: { min: 0, max: 100, threshold: 60 },
    geopoliticalRisk: { min: 0, max: 100, threshold: 70 },
    marketVolatility: { min: 0, max: 100, threshold: 65 },
};

// Monitored Domains
export const MONITORED_TOPICS = [
    'raw-materials-markets',
    'critical-minerals',
    'trade-policy',
    'export-controls',
    'mining-reforms',
    'energy-transition',
    'supply-chain-disruption',
] as const;

// Critical Minerals List
export const CRITICAL_MINERALS = [
    'lithium',
    'cobalt',
    'antimony',
    'copper',
    'uranium',
    'nickel',
    'rare-earths',
    'graphite',
    'manganese',
    'tungsten',
] as const;

// Ignored Topics (unless material impact)
export const IGNORED_TOPICS = [
    'general-politics',
    'entertainment',
    'generic-economy',
] as const;

// Section Types
export type SectionType =
    | 'homepage-hero'
    | 'signals'
    | 'article-headline'
    | 'article-body'
    | 'why-this-matters'
    | 'market-widgets'
    | 'related-news'
    | 'most-read';

// Section Writing Logic
export const SECTION_LOGIC: Record<SectionType, {
    style: string;
    maxLength: number;
    focus: string;
}> = {
    'homepage-hero': {
        style: 'macro-strategic',
        maxLength: 300,
        focus: 'Global impact, strategic framing',
    },
    'signals': {
        style: 'short-sharp',
        maxLength: 100,
        focus: 'Anomaly detection, quick alerts',
    },
    'article-headline': {
        style: 'neutral-impactful',
        maxLength: 120,
        focus: 'Material + action + impact',
    },
    'article-body': {
        style: 'neutral-analytical',
        maxLength: 2000,
        focus: 'Data-driven, balanced analysis',
    },
    'why-this-matters': {
        style: 'direct-relevance',
        maxLength: 200,
        focus: 'Investor/supply chain implications',
    },
    'market-widgets': {
        style: 'data-first',
        maxLength: 50,
        focus: 'Price, change, trend',
    },
    'related-news': {
        style: 'concise-link',
        maxLength: 80,
        focus: 'Material connection',
    },
    'most-read': {
        style: 'headline-only',
        maxLength: 100,
        focus: 'Engagement metrics',
    },
};

// Language Configuration
export const SUPPORTED_LANGUAGES = ['tr', 'en', 'zh'] as const;
export type SupportedLanguage = typeof SUPPORTED_LANGUAGES[number];

// Tone Guidelines
export const TONE_GUIDELINES = {
    institutional: true,
    calm: true,
    analytical: true,
    noHype: true,
    noEmotionalLanguage: true,
} as const;

// Intelligence Score Interface
export interface IntelligenceScore {
    supplyImpact: number;
    demandImpact: number;
    geopoliticalRisk: number;
    marketVolatility: number;
    overallScore: number;
}

// Calculate overall intelligence score
export function calculateIntelligenceScore(
    supplyImpact: number,
    demandImpact: number,
    geopoliticalRisk: number,
    marketVolatility: number
): IntelligenceScore {
    const weights = {
        supply: 0.3,
        demand: 0.25,
        geopolitical: 0.25,
        volatility: 0.2,
    };

    const overallScore = Math.round(
        supplyImpact * weights.supply +
        demandImpact * weights.demand +
        geopoliticalRisk * weights.geopolitical +
        marketVolatility * weights.volatility
    );

    return {
        supplyImpact,
        demandImpact,
        geopoliticalRisk,
        marketVolatility,
        overallScore,
    };
}

// Check if topic is material-relevant
export function isMaterialRelevant(topic: string): boolean {
    const materialKeywords = [
        ...CRITICAL_MINERALS,
        'mining', 'refining', 'processing',
        'tariff', 'export', 'import', 'quota',
        'supply', 'demand', 'shortage', 'surplus',
        'battery', 'ev', 'energy', 'grid',
        'refinery', 'smelter', 'extraction',
    ];

    const lowerTopic = topic.toLowerCase();
    return materialKeywords.some(keyword => lowerTopic.includes(keyword));
}

// Determine if content update is needed
export function shouldUpdateContent(
    currentScore: number,
    newScore: number,
    threshold: number = 10
): boolean {
    return Math.abs(newScore - currentScore) >= threshold;
}
