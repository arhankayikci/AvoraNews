import { NextResponse } from 'next/server';
import { marketMovers } from '@/data/intelligence';

export async function GET() {
    try {
        // In a real app, this would fetch from a database or external API
        // For now, we serve the mock data but through a proper API route

        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 500));

        return NextResponse.json({
            data: marketMovers,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch market data' },
            { status: 500 }
        );
    }
}
