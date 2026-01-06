import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

interface GeneratedArticle {
    content_tr: string;
    content_zh: string;
    keywords: string[];
    meta_description_tr: string;
    meta_description_zh: string;
}

export async function generateArticleContent(
    headline: string,
    summary: string,
    material: string | null,
    sourceUrl: string
): Promise<GeneratedArticle | null> {
    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️ GEMINI_API_KEY missing. Article generation skipped.');
        return null;
    }

    try {
        // Generate Turkish article
        const promptTR = `You are a professional financial journalist specializing in commodities and raw materials.

Create a detailed, SEO-optimized news article in TURKISH based on this information:
Headline: "${headline}"
Summary: "${summary}"
Topic: ${material || 'General commodities'}
Source URL: ${sourceUrl}

Requirements:
- Write 600-900 words in Turkish
- Use journalistic, professional tone
- Include market context and expert analysis
- Add relevant statistics and comparisons
- SEO-optimized with natural keyword integration
- Engaging introduction and conclusion
- Do NOT mention the source URL in the text
- Return ONLY the article text, no headlines or meta information

Article in Turkish:`;

        const resultTR = await model.generateContent(promptTR);
        const contentTR = await resultTR.response.text();

        // Generate Chinese article
        const promptZH = `You are a professional financial journalist specializing in commodities and raw materials.

Create a detailed, SEO-optimized news article in CHINESE based on this information:
Headline: "${headline}"
Summary: "${summary}"
Topic: ${material || 'General commodities'}

Requirements:
- Write 600-900 words in Chinese
- Use journalistic, professional tone
- Include market context and expert analysis
- Add relevant statistics and comparisons
- SEO-optimized with natural keyword integration
- Engaging introduction and conclusion
- Return ONLY the article text, no headlines or meta information

Article in Chinese:`;

        const resultZH = await model.generateContent(promptZH);
        const contentZH = await resultZH.response.text();

        // Generate keywords and meta descriptions
        const metaPrompt = `Based on this news about ${material || 'commodities'}:
"${headline}"

Generate:
1. 5-7 SEO keywords (comma-separated)
2. Meta description in Turkish (150-160 characters)
3. Meta description in Chinese (150-160 characters)

Return as JSON:
{
  "keywords": ["keyword1", "keyword2", ...],
  "meta_tr": "...",
  "meta_zh": "..."
}`;

        const metaResult = await model.generateContent(metaPrompt);
        const metaText = await metaResult.response.text();
        const jsonMatch = metaText.match(/\{[\s\S]*\}/);

        let keywords: string[] = [];
        let meta_tr = headline.substring(0, 160);
        let meta_zh = headline.substring(0, 160);

        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            keywords = parsed.keywords || [];
            meta_tr = parsed.meta_tr || meta_tr;
            meta_zh = parsed.meta_zh || meta_zh;
        }

        console.log('✅ Article generation successful');
        return {
            content_tr: contentTR.trim(),
            content_zh: contentZH.trim(),
            keywords,
            meta_description_tr: meta_tr,
            meta_description_zh: meta_zh
        };
    } catch (error) {
        console.error('❌ Article generation failed:', error);
        return null;
    }
}
