// Intelligence Data Types and Mock Data
// Real production content for raw materials intelligence platform

export interface IntelligenceStory {
    id: string;
    headline: string;
    headlineEn?: string;
    headlineZh?: string;
    insight: string;
    insightEn?: string;
    insightZh?: string;
    fullText?: string;
    whyThisMatters?: string;
    whyThisMattersEn?: string;
    whyThisMattersZh?: string;
    material: Material;
    impact: MarketImpact;
    importanceScore: number;
    region?: string;
    publishedAt: Date;
    readTime: number;
    views?: number;
    imageUrl?: string;
}

export interface Signal {
    id: string;
    title: string;
    titleEn?: string;
    titleZh?: string;
    type: 'price' | 'volume' | 'policy' | 'supply' | 'demand';
    material?: Material;
    change?: number;
    timestamp: Date;
}

export interface MarketMover {
    id: string;
    material: Material;
    price: number;
    change: number;
    changePercent: number;
    trend: 'up' | 'down' | 'flat';
}

export interface Anomaly {
    id: string;
    title: string;
    titleEn?: string;
    titleZh?: string;
    description: string;
    severity: 'high' | 'medium' | 'low';
    detectedAt: Date;
    material?: Material;
}

export type Material =
    | 'lithium'
    | 'copper'
    | 'nickel'
    | 'cobalt'
    | 'rare-earths'
    | 'iron-ore'
    | 'aluminum'
    | 'zinc'
    | 'gold'
    | 'silver'
    | 'platinum'
    | 'palladium'
    | 'uranium'
    | 'natural-gas'
    | 'crude-oil';

export type MarketImpact = 'bullish' | 'bearish' | 'neutral';

// Periodic table element symbols
export const elementSymbols: Record<Material, string> = {
    'lithium': 'Li',
    'copper': 'Cu',
    'nickel': 'Ni',
    'cobalt': 'Co',
    'rare-earths': 'RE',
    'iron-ore': 'Fe',
    'aluminum': 'Al',
    'zinc': 'Zn',
    'gold': 'Au',
    'silver': 'Ag',
    'platinum': 'Pt',
    'palladium': 'Pd',
    'uranium': 'U',
    'natural-gas': 'NG',
    'crude-oil': 'Oil',
};

export const materialLabels: Record<Material, string> = {
    'lithium': 'Lityum',
    'copper': 'Bakır',
    'nickel': 'Nikel',
    'cobalt': 'Kobalt',
    'rare-earths': 'Nadir Topraklar',
    'iron-ore': 'Demir Cevheri',
    'aluminum': 'Alüminyum',
    'zinc': 'Çinko',
    'gold': 'Altın',
    'silver': 'Gümüş',
    'platinum': 'Platin',
    'palladium': 'Paladyum',
    'uranium': 'Uranyum',
    'natural-gas': 'Doğalgaz',
    'crude-oil': 'Ham Petrol',
};

export const materialLabelsEn: Record<Material, string> = {
    'lithium': 'Lithium',
    'copper': 'Copper',
    'nickel': 'Nickel',
    'cobalt': 'Cobalt',
    'rare-earths': 'Rare Earths',
    'iron-ore': 'Iron Ore',
    'aluminum': 'Aluminum',
    'zinc': 'Zinc',
    'gold': 'Gold',
    'silver': 'Silver',
    'platinum': 'Platinum',
    'palladium': 'Palladium',
    'uranium': 'Uranium',
    'natural-gas': 'Natural Gas',
    'crude-oil': 'Crude Oil',
};

export const materialLabelsZh: Record<Material, string> = {
    'lithium': '锂',
    'copper': '铜',
    'nickel': '镍',
    'cobalt': '钴',
    'rare-earths': '稀土',
    'iron-ore': '铁矿石',
    'aluminum': '铝',
    'zinc': '锌',
    'gold': '黄金',
    'silver': '白银',
    'platinum': '铂金',
    'palladium': '钯金',
    'uranium': '铀',
    'natural-gas': '天然气',
    'crude-oil': '原油',
};

export const impactLabels: Record<MarketImpact, string> = {
    'bullish': 'Yükseliş',
    'bearish': 'Düşüş',
    'neutral': 'Nötr',
};

export const impactLabelsEn: Record<MarketImpact, string> = {
    'bullish': 'Bullish',
    'bearish': 'Bearish',
    'neutral': 'Neutral',
};

export const impactLabelsZh: Record<MarketImpact, string> = {
    'bullish': '看涨',
    'bearish': '看跌',
    'neutral': '中性',
};

// Mock Intelligence Stories with multilingual content
export const intelligenceStories: IntelligenceStory[] = [
    {
        id: '1',
        headline: 'Şili\'nin lityum millileştirme planı batarya tedarik zincirini sarsıyor',
        headlineEn: 'Chile\'s lithium nationalization plan rattles battery supply chain',
        headlineZh: '智利锂矿国有化计划冲击电池供应链',
        insight: 'Hükümet lityum çıkarımı üzerinde devlet kontrolü açıkladı, küresel arzın %25\'i etkileniyor.',
        insightEn: 'Government announced state control over lithium extraction, affecting 25% of global supply.',
        insightZh: '政府宣布对锂矿开采实施国家控制，影响全球25%的供应。',
        whyThisMatters: 'Şili dünyanın en büyük lityum rezervlerine sahip. Bu politika değişikliği tedarik zinciri çeşitlenmesini hızlandırabilir.',
        whyThisMattersEn: 'Chile has the world\'s largest lithium reserves. This policy shift may accelerate supply chain diversification.',
        whyThisMattersZh: '智利拥有世界最大的锂储量。这一政策转变可能加速供应链多元化。',
        material: 'lithium',
        impact: 'bearish',
        importanceScore: 95,
        region: 'Güney Amerika',
        publishedAt: new Date('2026-01-05T14:30:00'),
        readTime: 6,
        views: 12847,
    },
    {
        id: '2',
        headline: 'Kongo madencilik reformu küresel kobalt arzının %60\'ını tehdit ediyor',
        headlineEn: 'Congo mining reform threatens 60% of global cobalt supply',
        headlineZh: '刚果矿业改革威胁全球60%钴供应',
        insight: 'Yeni ihracat vergileri ve yerel işleme zorunlulukları batarya malzeme akışlarını yeniden şekillendirebilir.',
        insightEn: 'New export taxes and local processing requirements could reshape battery material flows.',
        insightZh: '新的出口税和本地加工要求可能重塑电池材料流向。',
        material: 'cobalt',
        impact: 'bearish',
        importanceScore: 88,
        region: 'Afrika',
        publishedAt: new Date('2026-01-05T11:15:00'),
        readTime: 4,
        views: 8234,
    },
    {
        id: '3',
        headline: 'Çin yatırımları artarken Endonezya nikel işleme kapasitesi iki katına çıkıyor',
        headlineEn: 'Indonesia nickel processing capacity doubles as Chinese investments surge',
        headlineZh: '中国投资激增，印尼镍加工能力翻倍',
        insight: 'Yeni HPAL tesisleri 2026 ortasına kadar EV batarya pazarını Sınıf 1 nikelle dolduracak.',
        insightEn: 'New HPAL facilities will flood EV battery market with Class 1 nickel by mid-2026.',
        insightZh: '新的HPAL设施将在2026年中前向电动汽车电池市场供应一级镍。',
        material: 'nickel',
        impact: 'bullish',
        importanceScore: 82,
        region: 'Asya Pasifik',
        publishedAt: new Date('2026-01-05T09:45:00'),
        readTime: 5,
        views: 6891,
    },
    {
        id: '4',
        headline: 'Yapay zeka veri merkezi talebi tahminleri aşarken bakır açığı genişliyor',
        headlineEn: 'Copper deficit widens as AI data center demand exceeds forecasts',
        headlineZh: 'AI数据中心需求超预期，铜缺口扩大',
        insight: 'Goldman Sachs, hyperscaler inşaatlarını gerekçe göstererek 2026 bakır talebini %8 artırdı.',
        insightEn: 'Goldman Sachs raised 2026 copper demand by 8% citing hyperscaler construction.',
        insightZh: '高盛将2026年铜需求预期上调8%，理由是超大规模数据中心建设。',
        material: 'copper',
        impact: 'bullish',
        importanceScore: 79,
        region: 'Küresel',
        publishedAt: new Date('2026-01-05T08:20:00'),
        readTime: 3,
        views: 9456,
    },
    {
        id: '5',
        headline: 'Teksas\'ta nadir toprak ayırma tesisi açıldı, Çin hakimiyetine meydan okunuyor',
        headlineEn: 'Rare earth separation facility opens in Texas, challenging China\'s dominance',
        headlineZh: '德州稀土分离设施开业，挑战中国主导地位',
        insight: 'USA Rare Earth ticari operasyonlara başladı, 1998\'den bu yana ilk yerli ağır nadir toprak rafinerisi.',
        insightEn: 'USA Rare Earth began commercial operations, first domestic heavy rare earth refinery since 1998.',
        insightZh: 'USA Rare Earth开始商业运营，是1998年以来首个国内重稀土精炼厂。',
        material: 'rare-earths',
        impact: 'neutral',
        importanceScore: 75,
        region: 'Kuzey Amerika',
        publishedAt: new Date('2026-01-05T07:00:00'),
        readTime: 4,
        views: 5123,
    },
    {
        id: '6',
        headline: 'Çin çelik üretimi 3 yılın en düşük seviyesine inerken demir cevheri vadeli işlemleri düşüyor',
        headlineEn: 'Iron ore futures fall as China steel production hits 3-year low',
        headlineZh: '中国钢铁产量创三年新低，铁矿石期货下跌',
        insight: 'Gayrimenkul sektörü zayıflığı demir talebi görünümünü etkilemeye devam ediyor.',
        insightEn: 'Real estate sector weakness continues to weigh on iron demand outlook.',
        insightZh: '房地产行业疲软继续拖累铁矿需求前景。',
        material: 'iron-ore',
        impact: 'bearish',
        importanceScore: 72,
        region: 'Asya Pasifik',
        publishedAt: new Date('2026-01-04T16:30:00'),
        readTime: 3,
        views: 4567,
    },
    {
        id: '7',
        headline: 'Enerji fiyatları stabil hale gelirken Avrupa\'da alüminyum eritme tesisleri yeniden açılıyor',
        headlineEn: 'European aluminum smelters restart as energy prices stabilize',
        headlineZh: '能源价格企稳，欧洲铝冶炼厂重启',
        insight: 'Hydro ve Norsk 400kt kapasiteyi yeniden başlattı, arz endişelerini hafifletti.',
        insightEn: 'Hydro and Norsk restarted 400kt capacity, easing supply concerns.',
        insightZh: 'Hydro和Norsk重启40万吨产能，缓解供应担忧。',
        material: 'aluminum',
        impact: 'bullish',
        importanceScore: 68,
        region: 'Avrupa',
        publishedAt: new Date('2026-01-04T14:00:00'),
        readTime: 3,
        views: 3892,
    },
    {
        id: '8',
        headline: 'Nükleer rönesans hızlanırken uranyum spot fiyatı 100 doları aştı',
        headlineEn: 'Uranium spot price exceeds $100 as nuclear renaissance accelerates',
        headlineZh: '核电复兴加速，铀现货价格突破100美元',
        insight: 'Japonya reaktör yeniden başlatmaları ve yeni SMR siparişleri on yılın en yüksek fiyatlarını tetikliyor.',
        insightEn: 'Japan reactor restarts and new SMR orders trigger decade-high prices.',
        insightZh: '日本反应堆重启和新SMR订单推动价格创十年新高。',
        material: 'uranium',
        impact: 'bullish',
        importanceScore: 85,
        region: 'Küresel',
        publishedAt: new Date('2026-01-04T10:00:00'),
        readTime: 5,
        views: 7234,
    },
    {
        id: '9',
        headline: 'Londra Metal Borsası\'nda çinko stokları 20 yılın en düşük seviyesine indi',
        headlineEn: 'LME zinc stocks hit 20-year low',
        headlineZh: 'LME锌库存创20年新低',
        insight: 'Avustralya\'daki arz aksaklıkları Peru\'daki üretim kesintileriyle birleşiyor.',
        insightEn: 'Supply disruptions in Australia combine with production cuts in Peru.',
        insightZh: '澳大利亚供应中断与秘鲁减产叠加。',
        material: 'zinc',
        impact: 'bullish',
        importanceScore: 65,
        region: 'Küresel',
        publishedAt: new Date('2026-01-04T08:30:00'),
        readTime: 3,
        views: 2891,
    },
    {
        id: '10',
        headline: 'Merkez bankaları rezervleri çeşitlendirirken altın rekor kırıyor',
        headlineEn: 'Gold hits record as central banks diversify reserves',
        headlineZh: '央行多元化储备，黄金创历史新高',
        insight: 'BRICS ülkeleri dolar hakimiyetinden uzaklaşma sürecinde külçe biriktiriyor.',
        insightEn: 'BRICS nations accumulate bullion as part of de-dollarization push.',
        insightZh: 'BRICS国家在去美元化进程中积累黄金。',
        material: 'gold',
        impact: 'bullish',
        importanceScore: 77,
        region: 'Küresel',
        publishedAt: new Date('2026-01-03T15:00:00'),
        readTime: 4,
        views: 11234,
    },
];

// Mock Signals with multilingual content
export const signals: Signal[] = [
    {
        id: 's1',
        title: 'Şanghay\'da lityum karbonat spot fiyatı %4.2 düştü',
        titleEn: 'Shanghai lithium carbonate spot price down 4.2%',
        titleZh: '上海碳酸锂现货价格下跌4.2%',
        type: 'price',
        material: 'lithium',
        change: -4.2,
        timestamp: new Date('2026-01-05T15:30:00'),
    },
    {
        id: 's2',
        title: 'Bakır vadeli işlem hacmi 30 günlük ortalamanın %180 üzerine çıktı',
        titleEn: 'Copper futures volume 180% above 30-day average',
        titleZh: '铜期货成交量较30日均值高出180%',
        type: 'volume',
        material: 'copper',
        timestamp: new Date('2026-01-05T14:45:00'),
    },
    {
        id: 's3',
        title: 'AB kritik mineraller yasası değişiklikleri için oylama yapıyor',
        titleEn: 'EU votes on critical minerals law amendments',
        titleZh: '欧盟就关键矿物法修正案进行投票',
        type: 'policy',
        timestamp: new Date('2026-01-05T12:00:00'),
    },
    {
        id: 's4',
        title: 'Escondida madeni işçileri grev oylaması açıkladı',
        titleEn: 'Escondida mine workers announce strike vote',
        titleZh: 'Escondida矿工宣布罢工投票',
        type: 'supply',
        material: 'copper',
        timestamp: new Date('2026-01-05T10:30:00'),
    },
    {
        id: 's5',
        title: 'Tesla nikel satın alma siparişlerini %40 artırdı',
        titleEn: 'Tesla increases nickel purchase orders by 40%',
        titleZh: '特斯拉将镍采购订单增加40%',
        type: 'demand',
        material: 'nickel',
        change: 40,
        timestamp: new Date('2026-01-05T09:00:00'),
    },
];

// Mock Market Movers
export const marketMovers: MarketMover[] = [
    { id: 'm1', material: 'uranium', price: 102.45, change: 3.21, changePercent: 3.24, trend: 'up' },
    { id: 'm2', material: 'copper', price: 9234.50, change: 156.00, changePercent: 1.72, trend: 'up' },
    { id: 'm3', material: 'lithium', price: 14200, change: -620, changePercent: -4.18, trend: 'down' },
    { id: 'm4', material: 'nickel', price: 16890, change: 234, changePercent: 1.41, trend: 'up' },
    { id: 'm5', material: 'gold', price: 2156.80, change: 28.40, changePercent: 1.33, trend: 'up' },
    { id: 'm6', material: 'iron-ore', price: 118.25, change: -2.15, changePercent: -1.79, trend: 'down' },
];

// Mock Anomalies with multilingual content
export const anomalies: Anomaly[] = [
    {
        id: 'a1',
        title: 'Olağandışı lityum vadeli işlem birikimi',
        titleEn: 'Unusual lithium futures accumulation',
        titleZh: '异常的锂期货持仓积累',
        description: 'Politika haberleri öncesinde kurumsal pozisyonlanmayı gösteren büyük blok işlemler tespit edildi.',
        severity: 'high',
        detectedAt: new Date('2026-01-05T13:00:00'),
        material: 'lithium',
    },
    {
        id: 'a2',
        title: 'Bakır depo çekilişleri hızlanıyor',
        titleEn: 'Copper warehouse drawdowns accelerating',
        titleZh: '铜仓库提货加速',
        description: 'LME bakır stokları mevsimsel ortalamanın 3 katı hızla düşüyor.',
        severity: 'medium',
        detectedAt: new Date('2026-01-05T11:30:00'),
        material: 'copper',
    },
    {
        id: 'a3',
        title: 'Myanmar\'dan nadir toprak ihracatında ani artış',
        titleEn: 'Rare earth exports from Myanmar spike',
        titleZh: '缅甸稀土出口激增',
        description: 'Uydu görüntüleri sınır kapılarında artan aktivite gösteriyor.',
        severity: 'medium',
        detectedAt: new Date('2026-01-05T08:00:00'),
        material: 'rare-earths',
    },
];

// Policy & Trade Watch
export interface PolicyItem {
    id: string;
    title: string;
    titleEn?: string;
    titleZh?: string;
    region: string;
    date: Date;
    status: 'upcoming' | 'active' | 'passed';
}

export const policyWatch: PolicyItem[] = [
    { id: 'p1', title: 'AB Kritik Hammaddeler Yasası oylaması', titleEn: 'EU Critical Raw Materials Act vote', titleZh: '欧盟关键原材料法案投票', region: 'Avrupa', date: new Date('2026-01-08'), status: 'upcoming' },
    { id: 'p2', title: 'ABD-Çin nadir toprak gümrük tarifesi gözden geçirmesi', titleEn: 'US-China rare earth tariff review', titleZh: '中美稀土关税审查', region: 'Küresel', date: new Date('2026-01-15'), status: 'upcoming' },
    { id: 'p3', title: 'Endonezya nikel ihracat kotası yenilenmesi', titleEn: 'Indonesia nickel export quota renewal', titleZh: '印尼镍出口配额续期', region: 'Asya Pasifik', date: new Date('2026-01-12'), status: 'upcoming' },
    { id: 'p4', title: 'Şili lityum telif hakkı düzenlemesi', titleEn: 'Chile lithium royalty regulation', titleZh: '智利锂矿特许权费规定', region: 'Güney Amerika', date: new Date('2026-01-10'), status: 'active' },
];

// Regional Focus
export interface RegionalData {
    id: string;
    region: string;
    headline: string;
    headlineEn?: string;
    headlineZh?: string;
    stories: number;
}

export const regionalFocus: RegionalData[] = [
    { id: 'r1', region: 'Asya Pasifik', headline: 'Endonezya nikel artışı EV arzını yeniden şekillendiriyor', headlineEn: 'Indonesia nickel surge reshapes EV supply', headlineZh: '印尼镍矿热潮重塑电动车供应', stories: 23 },
    { id: 'r2', region: 'Güney Amerika', headline: 'Lityum üçgeni politikaları yoğunlaşıyor', headlineEn: 'Lithium triangle politics intensify', headlineZh: '锂三角政治博弈加剧', stories: 18 },
    { id: 'r3', region: 'Afrika', headline: 'Kongo madencilik reformu ilerlemesi durdu', headlineEn: 'Congo mining reform progress stalls', headlineZh: '刚果矿业改革进展停滞', stories: 12 },
    { id: 'r4', region: 'Avrupa', headline: 'Yeşil mutabakat mineral stratejisi güncelleniyor', headlineEn: 'Green deal mineral strategy update', headlineZh: '绿色协议矿物战略更新', stories: 15 },
];
