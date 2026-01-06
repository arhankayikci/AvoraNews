/**
 * AvoraHub Intelligence Engine
 * Processes raw data into actionable intelligence
 */

import {
    IntelligenceScore,
    calculateIntelligenceScore,
    isMaterialRelevant,
    shouldUpdateContent,
    SECTION_LOGIC,
    SectionType,
    CRITICAL_MINERALS,
} from './ai-brain-config';
import { IntelligenceStory, Material } from '@/data/intelligence';

// Intelligence Processing Result
export interface ProcessedIntelligence {
    story: IntelligenceStory;
    score: IntelligenceScore;
    priority: 'critical' | 'high' | 'medium' | 'low';
    sections: SectionType[];
}

// Prioritize content based on intelligence scoring
export function prioritizeContent(): {
    hero: IntelligenceStory;
    secondary: IntelligenceStory[];
    stream: IntelligenceStory[];
} {
    // Import stories dynamically to avoid circular dependency
    const { intelligenceStories } = require('@/data/intelligence');

    // Score and sort all stories
    const scoredStories = intelligenceStories.map((story: IntelligenceStory) => ({
        story,
        score: story.importanceScore,
    }));

    scoredStories.sort((a: { score: number }, b: { score: number }) => b.score - a.score);

    return {
        hero: scoredStories[0]?.story,
        secondary: scoredStories.slice(1, 4).map((s: { story: IntelligenceStory }) => s.story),
        stream: scoredStories.slice(4).map((s: { story: IntelligenceStory }) => s.story),
    };
}

// Get section-specific content guidelines
export function getSectionGuidelines(section: SectionType) {
    return SECTION_LOGIC[section];
}

// Detect material from text
export function detectMaterial(text: string): Material | null {
    const lowerText = text.toLowerCase();

    const materialKeywords: Record<Material, string[]> = {
        'lithium': ['lithium', 'lityum', '锂', 'li-ion', 'batarya'],
        'copper': ['copper', 'bakır', '铜', 'cu'],
        'nickel': ['nickel', 'nikel', '镍', 'ni'],
        'cobalt': ['cobalt', 'kobalt', '钴', 'co'],
        'rare-earths': ['rare earth', 'nadir toprak', '稀土', 'neodymium', 'dysprosium'],
        'iron-ore': ['iron ore', 'demir cevheri', '铁矿石', 'fe'],
        'aluminum': ['aluminum', 'aluminium', 'alüminyum', '铝', 'al'],
        'zinc': ['zinc', 'çinko', '锌', 'zn'],
        'gold': ['gold', 'altın', '黄金', 'au'],
        'silver': ['silver', 'gümüş', '白银', 'ag'],
        'platinum': ['platinum', 'platin', '铂金', 'pt'],
        'palladium': ['palladium', 'paladyum', '钯金', 'pd'],
        'uranium': ['uranium', 'uranyum', '铀', 'u', 'nuclear', 'nükleer'],
        'natural-gas': ['natural gas', 'doğalgaz', '天然气', 'lng'],
        'crude-oil': ['crude oil', 'ham petrol', '原油', 'brent', 'wti'],
    };

    for (const [material, keywords] of Object.entries(materialKeywords)) {
        if (keywords.some(kw => lowerText.includes(kw))) {
            return material as Material;
        }
    }

    return null;
}

// Generate signal from story
export function generateSignal(story: IntelligenceStory): {
    type: 'price' | 'volume' | 'policy' | 'supply' | 'demand';
    urgency: 'high' | 'medium' | 'low';
} {
    const headline = story.headline.toLowerCase();

    let type: 'price' | 'volume' | 'policy' | 'supply' | 'demand' = 'supply';

    if (headline.includes('fiyat') || headline.includes('price') || headline.includes('价格')) {
        type = 'price';
    } else if (headline.includes('hacim') || headline.includes('volume') || headline.includes('成交量')) {
        type = 'volume';
    } else if (headline.includes('politika') || headline.includes('policy') || headline.includes('政策') ||
        headline.includes('yasa') || headline.includes('law') || headline.includes('tarife')) {
        type = 'policy';
    } else if (headline.includes('talep') || headline.includes('demand') || headline.includes('需求')) {
        type = 'demand';
    }

    const urgency = story.importanceScore >= 85 ? 'high' :
        story.importanceScore >= 70 ? 'medium' : 'low';

    return { type, urgency };
}

// Check if story affects existing content
export function affectsExistingContent(
    newStory: IntelligenceStory,
    existingStories: IntelligenceStory[]
): IntelligenceStory[] {
    return existingStories.filter(existing =>
        existing.material === newStory.material ||
        existing.region === newStory.region
    );
}
