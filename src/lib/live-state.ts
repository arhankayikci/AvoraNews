/**
 * AvoraHub Live State Manager
 * Manages real-time state and event processing
 */

import {
    MarketEvent,
    PageState,
    determinePageState,
    determineUpdateType,
    eventAffectsComponent,
    isDataStale,
    formatRelativeTime,
    generatePriceContext,
} from './live-ecosystem';

// Live State Store
interface LiveState {
    pageState: PageState;
    events: MarketEvent[];
    lastUpdate: Date;
    componentStates: Record<string, {
        lastUpdate: Date;
        isStale: boolean;
    }>;
}

let state: LiveState = {
    pageState: 'calm',
    events: [],
    lastUpdate: new Date(),
    componentStates: {},
};

// Get current state
export function getLiveState(): LiveState {
    return { ...state };
}

// Get page state
export function getPageState(): PageState {
    return state.pageState;
}

// Process new event
export function processEvent(event: MarketEvent): {
    updateType: 'micro' | 'impact' | 'structural';
    affectedComponents: string[];
} {
    // Add event to queue
    state.events.push(event);

    // Keep only last 50 events
    if (state.events.length > 50) {
        state.events = state.events.slice(-50);
    }

    // Recalculate page state
    state.pageState = determinePageState(state.events);
    state.lastUpdate = new Date();

    // Determine update type
    const updateType = determineUpdateType(event.magnitude, state.pageState);

    // Find affected components
    const components = ['hero', 'signals', 'prices', 'news'] as const;
    const affectedComponents = components.filter(c =>
        eventAffectsComponent(event, c)
    );

    return { updateType, affectedComponents };
}

// Update component state
export function updateComponentState(componentId: string): void {
    state.componentStates[componentId] = {
        lastUpdate: new Date(),
        isStale: false,
    };
}

// Check component staleness
export function checkComponentStale(
    componentId: string,
    thresholdMinutes: number = 15
): boolean {
    const componentState = state.componentStates[componentId];
    if (!componentState) return true;

    const threshold = thresholdMinutes * 60 * 1000;
    const isStale = Date.now() - componentState.lastUpdate.getTime() > threshold;

    if (isStale && !componentState.isStale) {
        state.componentStates[componentId].isStale = true;
    }

    return isStale;
}

// Get live context for price
export function getPriceContext(material: string, change: number): string {
    const relevantEvent = state.events.find(e =>
        e.material.toLowerCase() === material.toLowerCase() &&
        e.type === 'price-movement' &&
        Date.now() - e.timestamp.getTime() < 3600000
    );

    return generatePriceContext(material, change, relevantEvent);
}

// Format time for display
export function formatLiveTime(date: Date, lang: string = 'tr'): string {
    return formatRelativeTime(date, lang);
}

// Clear old events
export function pruneEvents(maxAgeHours: number = 24): void {
    const cutoff = Date.now() - (maxAgeHours * 3600000);
    state.events = state.events.filter(e =>
        e.timestamp.getTime() > cutoff
    );
}

// Reset state (for testing)
export function resetState(): void {
    state = {
        pageState: 'calm',
        events: [],
        lastUpdate: new Date(),
        componentStates: {},
    };
}
