/**
 * AvoraHub Live Ecosystem Configuration
 * Event-driven architecture for real-time intelligence
 * 
 * Core principle: Nothing is published as final.
 * Everything exists in a live state.
 */

// Event Types that trigger updates
export type EventType =
    | 'price-movement'
    | 'policy-announcement'
    | 'trade-restriction'
    | 'supply-disruption'
    | 'capacity-change'
    | 'market-reaction';

// Page State Types
export type PageState = 'calm' | 'alert' | 'volatile' | 'breaking';

// Update Types
export type UpdateType = 'micro' | 'impact' | 'structural';

// Event Interface
export interface MarketEvent {
    id: string;
    type: EventType;
    material: string;
    description: string;
    magnitude: number; // 0-100
    timestamp: Date;
    source?: string;
}

// Page State Configuration
export const PAGE_STATE_CONFIG: Record<PageState, {
    emphasis: 'normal' | 'elevated' | 'high' | 'critical';
    refreshRate: number; // seconds
    headerStyle: string;
}> = {
    calm: {
        emphasis: 'normal',
        refreshRate: 300, // 5 min
        headerStyle: 'default',
    },
    alert: {
        emphasis: 'elevated',
        refreshRate: 120, // 2 min
        headerStyle: 'alert-border',
    },
    volatile: {
        emphasis: 'high',
        refreshRate: 60, // 1 min
        headerStyle: 'volatile-pulse',
    },
    breaking: {
        emphasis: 'critical',
        refreshRate: 15, // 15 sec
        headerStyle: 'breaking-banner',
    },
};

// Stale Data Thresholds (in minutes)
export const STALE_THRESHOLDS = {
    prices: 15,
    signals: 30,
    news: 60,
    analysis: 480, // 8 hours
};

// Update Decision Logic
export function determineUpdateType(
    eventMagnitude: number,
    currentState: PageState
): UpdateType {
    if (eventMagnitude >= 80 || currentState === 'breaking') {
        return 'structural';
    }
    if (eventMagnitude >= 50) {
        return 'impact';
    }
    return 'micro';
}

// Page State Determination
export function determinePageState(events: MarketEvent[]): PageState {
    const recentEvents = events.filter(e =>
        Date.now() - e.timestamp.getTime() < 3600000 // last hour
    );

    if (recentEvents.length === 0) return 'calm';

    const maxMagnitude = Math.max(...recentEvents.map(e => e.magnitude));
    const eventCount = recentEvents.length;

    if (maxMagnitude >= 90 || eventCount >= 5) return 'breaking';
    if (maxMagnitude >= 70 || eventCount >= 3) return 'volatile';
    if (maxMagnitude >= 40 || eventCount >= 2) return 'alert';
    return 'calm';
}

// Check if data is stale
export function isDataStale(
    lastUpdate: Date,
    dataType: keyof typeof STALE_THRESHOLDS
): boolean {
    const threshold = STALE_THRESHOLDS[dataType] * 60 * 1000;
    return Date.now() - lastUpdate.getTime() > threshold;
}

// Format relative time
export function formatRelativeTime(date: Date, lang: string = 'tr'): string {
    const now = Date.now();
    const diff = now - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);

    if (lang === 'tr') {
        if (minutes < 1) return 'Az önce';
        if (minutes < 60) return `${minutes} dk önce`;
        if (hours < 24) return `${hours} saat önce`;
        return `${Math.floor(hours / 24)} gün önce`;
    }

    if (lang === 'zh') {
        if (minutes < 1) return '刚刚';
        if (minutes < 60) return `${minutes}分钟前`;
        if (hours < 24) return `${hours}小时前`;
        return `${Math.floor(hours / 24)}天前`;
    }

    // English
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
}

// Generate price context
export function generatePriceContext(
    material: string,
    change: number,
    relatedEvent?: MarketEvent
): string {
    const direction = change > 0 ? '+' : '';
    const percent = `${direction}${change.toFixed(1)}%`;

    if (relatedEvent) {
        return `${percent} — ${relatedEvent.description}`;
    }

    return percent;
}

// Event affects component check
export function eventAffectsComponent(
    event: MarketEvent,
    componentType: 'hero' | 'signals' | 'prices' | 'news'
): boolean {
    switch (componentType) {
        case 'hero':
            return event.magnitude >= 70;
        case 'signals':
            return event.magnitude >= 30;
        case 'prices':
            return event.type === 'price-movement';
        case 'news':
            return event.magnitude >= 50;
        default:
            return false;
    }
}
