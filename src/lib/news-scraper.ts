import Parser from 'rss-parser';
import prisma from './prisma';
import { translateNewsItem } from './translator';
import { generateArticleContent } from './content-generator';

const parser = new Parser();

const FEEDS = [
    'https://www.mining.com/feed/',
    'https://oilprice.com/rss/main',
    'https://www.cnbc.com/id/19836768/device/rss/rss.html', // Energy
];

const KEYWORDS = [
    'Lithium', 'Cobalt', 'Nickel', 'Copper', 'Uranium',
    'Rare Earth', 'Battery', 'EV', 'Electric Vehicle',
    'Graphite', 'Manganese', 'Aluminum', 'Mining', 'Commodity'
];

interface ScrapedNews {
    headline: string;
    summary: string;
    url: string;
    source: string;
    publishedAt: Date;
    material?: string;
    imageUrl?: string;
}

function detectMaterial(text: string): string | undefined {
    const materials = ['Lithium', 'Cobalt', 'Nickel', 'Copper', 'Uranium', 'Gold', 'Silver', 'Graphite'];
    return materials.find(m => text.toLowerCase().includes(m.toLowerCase()));
}

export async function scrapeNews() {
    console.log('Starting news scrape with translation...');
    let savedCount = 0;

    for (const feedUrl of FEEDS) {
        try {
            console.log(`Fetching feed: ${feedUrl}`);
            const feed = await parser.parseURL(feedUrl);
            const sourceName = feed.title || new URL(feedUrl).hostname;

            for (const item of feed.items) {
                // Filter by date (last 7 days to ensure we get content)
                const pubDate = item.pubDate ? new Date(item.pubDate) : new Date();
                const oneWeekAgo = new Date();
                oneWeekAgo.setDate(oneWeekAgo.getDate() - 7); // 7 days buffer

                if (pubDate < oneWeekAgo) continue;

                // Content for keyword matching
                const content = `${item.title} ${item.contentSnippet || ''}`;

                // Check keywords
                const hasKeyword = KEYWORDS.some(k => content.toLowerCase().includes(k.toLowerCase()));
                if (!hasKeyword) continue;

                // Check availability (optimization: check url before translation)
                const exists = await prisma.newsItem.findUnique({ where: { url: item.link || '' } });
                if (exists) continue;

                const headline = item.title || 'No Title';
                const summary = item.contentSnippet?.substring(0, 300) || '';

                // Gemini Translation
                console.log(`📰 Processing: ${headline}`);
                const translations = await translateNewsItem(headline, summary);

                if (!translations) {
                    console.log(`⚠️ Translation failed, skipping this item`);
                    continue;
                }

                // Detect material first
                const materialTag = detectMaterial(content);

                // Gemini Article Generation
                console.log(`✍️ Generating SEO article...`);
                const article = await generateArticleContent(
                    headline,
                    summary,
                    materialTag || null,
                    item.link || ''
                );

                // Prepare data
                const newsData: ScrapedNews = {
                    headline: headline,
                    summary: summary,
                    url: item.link || '',
                    source: sourceName.trim(),
                    publishedAt: pubDate,
                    material: materialTag,
                    imageUrl: item.enclosure?.url,
                };

                // Save to DB
                try {
                    await prisma.newsItem.create({
                        data: {
                            headline: newsData.headline,
                            headline_tr: translations.tr.headline,
                            headline_zh: translations.zh.headline,

                            summary: newsData.summary,
                            summary_tr: translations.tr.summary,
                            summary_zh: translations.zh.summary,

                            content: item.content || newsData.summary,
                            content_tr: article?.content_tr,
                            content_zh: article?.content_zh,

                            keywords: article?.keywords ? JSON.stringify(article.keywords) : null,
                            meta_description_tr: article?.meta_description_tr,
                            meta_description_zh: article?.meta_description_zh,

                            url: newsData.url,
                            source: newsData.source,
                            publishedAt: newsData.publishedAt,
                            material: newsData.material,
                            category: 'Market News',
                            imageUrl: newsData.imageUrl,
                        },
                    });
                    savedCount++;
                    console.log(`✅ Saved: ${translations.tr.headline.substring(0, 50)}...`);
                } catch (dbError) {
                    console.error(`❌ Failed to save news: ${newsData.headline}`, dbError);
                }
            }
        } catch (feedError) {
            console.error(`Failed to parse feed: ${feedUrl}`, feedError);
        }
    }

    console.log(`Scrape finished. Saved ${savedCount} new items.`);
    return { success: true, count: savedCount };
}
