// AI-Powered Content Prioritization Logic
// Simulates intelligent layout decisions based on story importance

import { IntelligenceStory, intelligenceStories } from '@/data/intelligence';

interface PrioritizedContent {
    hero: IntelligenceStory;
    secondary: IntelligenceStory[];
    stream: IntelligenceStory[];
    mostRead: IntelligenceStory[];
}

/**
 * AI Prioritization Engine
 * Determines story placement based on:
 * - Importance score (AI-computed)
 * - Recency
 * - Market impact severity
 * - User engagement (views)
 */
export function prioritizeContent(): PrioritizedContent {
    // Sort by importance score (AI-determined)
    const sortedByImportance = [...intelligenceStories].sort(
        (a, b) => b.importanceScore - a.importanceScore
    );

    // Hero: highest importance story
    const hero = sortedByImportance[0];

    // Secondary: next 2 most important
    const secondary = sortedByImportance.slice(1, 3);

    // Stream: remaining stories, sorted by time
    const stream = sortedByImportance.slice(3).sort(
        (a, b) => b.publishedAt.getTime() - a.publishedAt.getTime()
    );

    // Most read: sort by views
    const mostRead = [...intelligenceStories]
        .filter(s => s.views)
        .sort((a, b) => (b.views || 0) - (a.views || 0))
        .slice(0, 5);

    return { hero, secondary, stream, mostRead };
}

/**
 * Calculate dynamic importance score
 * This would be called by the AI model in production
 */
export function calculateImportanceScore(story: Partial<IntelligenceStory>): number {
    let score = 50; // Base score

    // Market impact weight
    if (story.impact === 'bearish') score += 15;
    if (story.impact === 'bullish') score += 10;

    // Recency boost (within 6 hours)
    if (story.publishedAt) {
        const hoursAgo = (Date.now() - story.publishedAt.getTime()) / (1000 * 60 * 60);
        if (hoursAgo < 6) score += 20;
        else if (hoursAgo < 24) score += 10;
    }

    // Critical material boost
    const criticalMaterials = ['lithium', 'cobalt', 'rare-earths', 'copper'];
    if (story.material && criticalMaterials.includes(story.material)) {
        score += 10;
    }

    // Cap at 100
    return Math.min(score, 100);
}

/**
 * Filter stories by material
 */
export function filterByMaterial(material: string): IntelligenceStory[] {
    return intelligenceStories.filter(s => s.material === material);
}

/**
 * Get stories by region
 */
export function getByRegion(region: string): IntelligenceStory[] {
    return intelligenceStories.filter(s => s.region === region);
}

/**
 * Get today's key materials based on story activity
 */
export function getTodaysKeyMaterials(): string[] {
    const materialCounts = new Map<string, number>();

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    intelligenceStories
        .filter(s => s.publishedAt >= today)
        .forEach(s => {
            const count = materialCounts.get(s.material) || 0;
            materialCounts.set(s.material, count + 1);
        });

    return Array.from(materialCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5)
        .map(([material]) => material);
}
