require('dotenv').config({ path: '.env.local' });

// Quick test script to add dummy data
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function addTestNews() {
    const testArticles = [
        {
            headline: "Global Copper Prices Surge Amid Supply Concerns",
            headline_tr: "Tedarik Endişeleri Nedeniyle Küresel Bakır Fiyatları Yükseliyor",
            headline_zh: "供应担忧推动全球铜价上涨",
            summary: "Copper prices reached new highs this week as global supply constraints continue.",
            summary_tr: "Küresel arz kısıtlamalarının devam etmesiyle bakır fiyatları bu hafta yeni rekorlara ulaştı.",
            summary_zh: "全球供应限制持续，铜价本周创下新高。",
            content: "Copper prices have surged to multi-year highs this week as supply chain disruptions continue to impact global markets.",
            content_tr: "Tedarik zinciri aksaklıklarının küresel piyasaları etkilemeye devam etmesiyle bakır fiyatları bu hafta çok yıllık zirvelere yükseldi.\n\nEndüstri analistleri, Şili ve Peru'daki başlıca madenlerde yaşanan üretim kesintilerinin fiyat artışının arkasındaki temel faktör olduğunu belirtiyor.\n\nElektrikli araç bataryaları ve yenilenebilir enerji altyapısı için artan talep, arz açığını daha da derinleştiriyor.",
            content_zh: "由于供应链中断继续影响全球市场，铜价本周飙升至多年高位。\n\n行业分析师指出，智利和秘鲁主要矿山的生产中断是价格上涨的主要因素。\n\n电动汽车电池和可再生能源基础设施的需求增加进一步加深了供应缺口。",
            url: "https://example.com/copper-surge-" + Date.now(),
            source: "Mining.com",
            material: "Copper",
            category: "Market News",
            keywords: '["Copper", "Supply Chain", "Mining", "Electric Vehicles", "Price Surge"]',
            meta_description_tr: "Bakır fiyatları tedarik endişeleri nedeniyle yükseliyor. İşte piyasaları etkileyen faktörler.",
            meta_description_zh: "铜价因供应担忧而上涨。以下是影响市场的因素。",
            publishedAt: new Date(),
        },
        {
            headline: "Lithium Market Faces Oversupply as New Mines Come Online",
            headline_tr: "Yeni Madenler Devreye Girdikçe Lityum Piyasası Arz Fazlasıyla Karşı Karşıya",
            headline_zh: "新矿投产导致锂市场供过于求",
            summary: "New lithium production facilities are creating supply pressures in the battery metals market.",
            summary_tr: "Yeni lityum üretim tesisleri batarya metalleri piyasasında arz baskısı yaratıyor.",
            summary_zh: "新的锂生产设施给电池金属市场带来供应压力。",
            content: "The lithium market is experiencing a shift as multiple new mining operations begin production.",
            content_tr: "Birden fazla yeni madencilik operasyonunun üretime başlamasıyla lityum piyasası bir değişim yaşıyor.\n\nAvustralya ve Arjantin'deki yeni tesisler, piyasaya önemli miktarda arz ekliyor ve bu durum fiyatlar üzerinde aşağı yönlü baskı oluşturuyor.\n\nAncak uzmanlar, elektrikli araç devrimi devam ettikçe bu arz fazlasının geçici olabileceğini belirtiyor.",
            content_zh: "随着多个新矿业运营开始生产，锂市场正在经历转变。\n\n澳大利亚和阿根廷的新设施为市场增加了大量供应，对价格造成下行压力。\n\n然而，专家表示，随着电动汽车革命的继续，这种供应过剩可能是暂时的。",
            url: "https://example.com/lithium-oversupply-" + Date.now(),
            source: "Reuters Commodities",
            material: "Lithium",
            category: "Market News",
            keywords: '["Lithium", "Mining", "Electric Vehicles", "Battery Metals", "Supply"]',
            meta_description_tr: "Lityum piyasasında arz fazlası. Yeni madenler ve elektrikli araç talebi dengesi.",
            meta_description_zh: "锂市场供应过剩。新矿山与电动汽车需求平衡。",
            publishedAt: new Date(Date.now() - 3600000), // 1 hour ago
        }
    ];

    for (const article of testArticles) {
        await prisma.newsItem.create({ data: article });
        console.log(`✅ Added: ${article.headline_tr}`);
    }

    console.log(`\n🎉 Added ${testArticles.length} test articles`);
}

addTestNews()
    .then(() => prisma.$disconnect())
    .catch((e) => {
        console.error(e);
        prisma.$disconnect();
    });
