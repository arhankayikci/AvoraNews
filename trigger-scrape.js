require('dotenv').config({ path: '.env.local' });
const fetch = require('next/dist/compiled/node-fetch'); // or standard fetch if node 18+

async function trigger() {
    try {
        console.log('Triggering scraper...');
        const res = await fetch('http://localhost:3000/api/admin/scrape', { method: 'POST' });
        const data = await res.json();
        console.log('Result:', data);
    } catch (e) {
        console.error('Error:', e);
    }
}

trigger();
