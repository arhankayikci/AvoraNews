import { NextResponse } from 'next/server';
import { scrapeNews } from '@/lib/news-scraper';

export async function POST(request: Request) {
    try {
        // Basic formatting for security key check if needed
        // const authHeader = request.headers.get('authorization');
        // if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
        //   return new Response('Unauthorized', { status: 401 });
        // }

        const result = await scrapeNews();

        return NextResponse.json({
            message: 'Scraping completed',
            savedCount: result.count
        });
    } catch (error) {
        console.error('Scraping failed:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
