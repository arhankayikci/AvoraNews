import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const category = searchParams.get('category');
        const limit = parseInt(searchParams.get('limit') || '10');
        const lang = searchParams.get('lang') || 'en'; // tr, zh, en

        // Fetch from DB
        let dbStories = await prisma.newsItem.findMany({
            take: limit,
            orderBy: { publishedAt: 'desc' },
            where: category ? { material: category } : undefined,
        });

        // Translate fields for frontend
        const translatedStories = dbStories.map((story: any) => {
            let headline = story.headline;
            let summary = story.summary;

            if (lang === 'tr' && story.headline_tr) {
                headline = story.headline_tr;
                summary = story.summary_tr || summary;
            } else if (lang === 'zh' && story.headline_zh) {
                headline = story.headline_zh;
                summary = story.summary_zh || summary;
            }

            return {
                ...story,
                headline,
                summary
            };
        });

        return NextResponse.json({
            stories: translatedStories,
            signals: [], // Signals will be real-time only
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('News API Error:', error);
        return NextResponse.json({
            stories: [],
            signals: [],
        }, { status: 500 });
    }
}
