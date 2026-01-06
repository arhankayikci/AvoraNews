# 🌍 AvoraHub - AI-Powered Global Commodities News Intelligence

> Yapay zeka destekli, çok dilli, SEO-optimize edilmiş otomatik haber platformu

## 🚀 Özellikler

- ✅ **Otomatik Haber Toplama**: RSS feeds'den güncel emtia haberleri
- ✅ **AI İçerik Üretimi**: Gemini AI ile 600-900 kelimelik SEO makaleleri
- ✅ **Çoklu Dil**: Türkçe, İngilizce, Çince (otomatik çeviri)
- ✅ **Real-time**: WebSocket ile canlı piyasa verileri
- ✅ **Authentication**: NextAuth.js ile güvenli giriş
- ✅ **Dynamic**: %100 veritabanı tabanlı, statik veri yok

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: PostgreSQL (Prisma ORM)
- **AI**: Google Gemini API
- **Auth**: NextAuth.js
- **Styling**: Vanilla CSS Modules
- **Deployment**: Vercel + Vercel Postgres

## 📦 Installation

```bash
npm install
npx prisma generate
npm run dev
```

## 🌐 Deployment

Detaylı deployment rehberi için `DEPLOYMENT_GUIDE.md` dosyasına bakın.

Kısaca:
1. GitHub'a push
2. Vercel'de import
3. Vercel Postgres ekle
4. Environment variables ayarla
5. Deploy!

## 🔑 Environment Variables

```env
DATABASE_URL=
DIRECT_URL=
GEMINI_API_KEY=
NEXTAUTH_SECRET=
NEXTAUTH_URL=
```

## 📄 License

Private Project
