import { GoogleGenerativeAI } from '@google/generative-ai';
import * as dotenv from 'dotenv';
import path from 'path';

// Load environment variables from .env.local
dotenv.config({ path: path.resolve(process.cwd(), '.env.local') });

// Initialize Gemini
// Note: In production, this key must be in .env.local
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

interface TranslationResult {
    tr: { headline: string; summary: string };
    zh: { headline: string; summary: string };
}

export async function translateNewsItem(headline: string, summary: string): Promise<TranslationResult | null> {
    // Real Translation with Gemini API
    if (!process.env.GEMINI_API_KEY) {
        console.warn('⚠️ GEMINI_API_KEY missing. Translation skipped.');
        return null;
    }

    try {
        const prompt = `You are a professional financial news translator specializing in commodities and raw materials.
    
Translate the following news headline and summary into Turkish (tr) and Chinese (zh).
Use natural, journalistic language. DO NOT add any prefixes like [TR] or suffixes like (Otomatik Çeviri).

Original Headline: "${headline}"
Original Summary: "${summary}"

Return ONLY a valid JSON object:
{
  "tr": { "headline": "...", "summary": "..." },
  "zh": { "headline": "...", "summary": "..." }
}`;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Extract JSON
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            console.log('✅ Translation successful');
            return parsed;
        }

        console.error('❌ Could not extract JSON from Gemini response');
        return null;
    } catch (error) {
        console.error('❌ Gemini translation failed:', error);
        return null;
    }
}
