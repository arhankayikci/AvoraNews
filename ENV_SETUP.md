# Production Environment Variables

## Required for Deployment

### Database (Vercel Postgres)
```
DATABASE_URL=postgres://...
DIRECT_URL=postgres://...
```

### Authentication
```
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=https://your-domain.vercel.app
```

### AI Services
```
GEMINI_API_KEY=AIzaSyDlda7Uq-VRUnOspYbSHQlLHyCzggG7d74
```

### Optional
```
NEXT_PUBLIC_SOCKET_URL=  # Leave empty for now (WebSocket disabled in production)
```

## Setup Instructions

1. **Vercel Postgres**:
   - Go to Vercel Dashboard → Storage → Create Postgres
   - Copy DATABASE_URL and DIRECT_URL to environment variables

2. **NEXTAUTH_SECRET**:
   ```bash
   openssl rand -base64 32
   ```

3. **Deploy**:
   ```bash
   vercel --prod
   ```

4. **Run Migrations**:
   ```bash
   vercel env pull .env.local
   npx prisma migrate deploy
   ```
