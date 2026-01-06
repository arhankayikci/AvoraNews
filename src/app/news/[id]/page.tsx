'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, TrendingUp, Bookmark, Share2, Calendar, Globe } from 'lucide-react';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function NewsDetailPage() {
    const params = useParams();
    const { language } = useApp();
    const [story, setStory] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [related, setRelated] = useState<any[]>([]);

    useEffect(() => {
        const fetchStory = async () => {
            if (!params.id) return;

            setLoading(true);
            try {
                const res = await fetch(`/api/news/${params.id}`);

                if (res.ok) {
                    const data = await res.json();
                    let storyData = data.story;

                    // Client-side translation mapping
                    if (storyData) {
                        if (language === 'tr' && storyData.headline_tr) {
                            storyData = {
                                ...storyData,
                                headline: storyData.headline_tr,
                                summary: storyData.summary_tr || storyData.summary,
                                content: storyData.content_tr || storyData.content
                            };
                        } else if (language === 'zh' && storyData.headline_zh) {
                            storyData = {
                                ...storyData,
                                headline: storyData.headline_zh,
                                summary: storyData.summary_zh || storyData.summary,
                                content: storyData.content_zh || storyData.content
                            };
                        }
                    }

                    setStory(storyData);
                    setRelated(data.related || []);
                } else {
                    // 404 or error - show not found
                    setStory(null);
                }
            } catch (error) {
                console.error('Failed to fetch story:', error);
                setStory(null);
            } finally {
                setLoading(false);
            }
        };

        fetchStory();
    }, [params.id, language]);

    if (loading) {
        return (
            <div className={styles.loadingPage}>
                <Header />
                <div className={styles.loadingContainer}>
                    <div className={styles.spinner}></div>
                </div>
                <Footer />
            </div>
        );
    }

    if (!story) {
        return (
            <div className={styles.errorPage}>
                <Header />
                <div className={styles.errorContainer}>
                    <h1>404</h1>
                    <p>{language === 'tr' ? 'Haber bulunamadı.' : 'News not found.'}</p>
                    <Link href="/" className={styles.backLink}>
                        <ArrowLeft size={16} />
                        {language === 'tr' ? 'Ana Sayfaya Dön' : 'Back to Home'}
                    </Link>
                </div>
                <Footer />
            </div>
        );
    }

    return (
        <div className={styles.page}>
            <Header />

            <main className={styles.main}>
                <div className={styles.container}>
                    {/* Breadcrumb / Back */}
                    <Link href="/" className={styles.backButton}>
                        <ArrowLeft size={16} />
                        <span>{language === 'tr' ? 'Haberlere Dön' : 'Back to News'}</span>
                    </Link>

                    <article className={styles.article}>
                        {/* Header */}
                        <header className={styles.header}>
                            <div className={styles.metaTop}>
                                <span className={styles.materialTag}>{story.material || 'General'}</span>
                                <span className={styles.date}>
                                    <Calendar size={14} />
                                    {new Date(story.publishedAt).toLocaleDateString()}
                                </span>
                            </div>

                            <h1 className={styles.title}>{story.headline}</h1>

                            <div className={styles.metaBottom}>
                                <div className={styles.source}>
                                    <Globe size={14} />
                                    <span className={styles.sourceName}>{story.source}</span>
                                </div>
                                <div className={styles.actions}>
                                    <button className={styles.actionBtn}>
                                        <Bookmark size={18} />
                                    </button>
                                    <button className={styles.actionBtn}>
                                        <Share2 size={18} />
                                    </button>
                                </div>
                            </div>
                        </header>

                        {/* Featured Image */}
                        {story.imageUrl && (
                            <div className={styles.imageContainer}>
                                <img
                                    src={story.imageUrl}
                                    alt={story.headline}
                                    className={styles.image}
                                    onError={(e) => {
                                        (e.target as HTMLImageElement).style.display = 'none';
                                    }}
                                />
                            </div>
                        )}

                        {/* Content */}
                        <div className={styles.content}>
                            {story.summary && (
                                <p className={styles.summary}>{story.summary}</p>
                            )}

                            {/* AI-Generated Article Content */}
                            <div className={styles.body}>
                                {story.content ? (
                                    <div className={styles.articleText}>
                                        {story.content.split('\n').map((paragraph: string, idx: number) => (
                                            paragraph.trim() && <p key={idx}>{paragraph}</p>
                                        ))}
                                    </div>
                                ) : (
                                    <p className={styles.noContent}>
                                        {language === 'tr'
                                            ? 'Detaylı içerik hazırlanıyor...'
                                            : 'Detailed content is being prepared...'}
                                    </p>
                                )}
                            </div>

                            {/* Keywords */}
                            {story.keywords && (
                                <div className={styles.keywords}>
                                    <h4>{language === 'tr' ? 'Anahtar Kelimeler' : 'Keywords'}</h4>
                                    <div className={styles.keywordTags}>
                                        {JSON.parse(typeof story.keywords === 'string' ? story.keywords : '[]').map((kw: string, idx: number) => (
                                            <span key={idx} className={styles.keywordTag}>{kw}</span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Source Reference */}
                            {story.url && (
                                <div className={styles.sourceReference}>
                                    <a href={story.url} target="_blank" rel="noopener noreferrer" className={styles.originalSource}>
                                        {language === 'tr' ? '📎 Orijinal Kaynak' : '📎 Original Source'}
                                    </a>
                                </div>
                            )}
                        </div>
                    </article>

                    {/* Sidebar / Related */}
                    <aside className={styles.sidebar}>
                        <h3 className={styles.sidebarTitle}>
                            {language === 'tr' ? 'İlgili Haberler' : 'Related News'}
                        </h3>
                        <div className={styles.relatedList}>
                            {related.map((item: any) => (
                                <Link href={`/news/${item.id}`} key={item.id} className={styles.relatedCard}>
                                    <span className={styles.relatedMaterial}>{item.material}</span>
                                    <h4 className={styles.relatedTitle}>{item.headline}</h4>
                                    <span className={styles.relatedDate}>
                                        {new Date(item.publishedAt).toLocaleDateString()}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </aside>
                </div>
            </main>

            <Footer />
        </div>
    );
}
