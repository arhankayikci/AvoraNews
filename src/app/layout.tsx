import type { Metadata } from 'next';
import { AppProvider } from '@/context/AppContext';
import AuthProvider from '@/components/AuthProvider';
import NewsTicker from '@/components/Ticker/NewsTicker';
import '@/styles/globals.css';

export const metadata: Metadata = {
    title: 'AvoraHub | Global Raw Materials Intelligence',
    description: 'Premium intelligence platform for global raw materials markets. Real-time analysis, AI-powered insights, and institutional-grade market intelligence.',
    keywords: ['raw materials', 'commodities', 'intelligence', 'market analysis', 'trading', 'lithium', 'copper', 'rare earths'],
    openGraph: {
        title: 'AvoraHub | Global Raw Materials Intelligence',
        description: 'Premium intelligence platform for global raw materials markets.',
        type: 'website',
        siteName: 'AvoraHub',
    },
    twitter: {
        card: 'summary_large_image',
        title: 'AvoraHub | Global Raw Materials Intelligence',
        description: 'Premium intelligence platform for global raw materials markets.',
    },
    robots: {
        index: true,
        follow: true,
    },
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="tr" suppressHydrationWarning>
            <body>
                <AuthProvider>
                    <AppProvider>
                        <NewsTicker />
                        {children}
                    </AppProvider>
                </AuthProvider>
            </body>
        </html>
    );
}
