import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        // Try to fetch from DB first
        const story = await prisma.newsItem.findUnique({
            where: { id: params.id }
        });

        if (!story) {
            return NextResponse.json(
                { error: 'Story not found' },
                { status: 404 }
            );
        }

        // Fetch related stories
        const related = await prisma.newsItem.findMany({
            where: {
                AND: [
                    { id: { not: params.id } },
                    { material: story.material }
                ]
            },
            take: 3,
            orderBy: { publishedAt: 'desc' }
        });

        return NextResponse.json({
            story,
            related
        });
    } catch (error) {
        console.error('News Detail API Error:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
