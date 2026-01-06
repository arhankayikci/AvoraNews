'use client';

import Link from 'next/link';
import { LayoutDashboard, FileText, Bell, Users, Activity, Settings, ArrowLeft, CheckCircle, AlertCircle, Clock } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

// Mock admin stats
const stats = {
    totalStories: 247,
    pendingReview: 12,
    activeAlerts: 8,
    activeUsers: 1243,
};

const recentActivity = [
    { id: 1, type: 'publish', message: 'Lityum analizi yayınlandı', time: '5 dk önce' },
    { id: 2, type: 'alert', message: 'Yeni sinyal oluşturuldu: Bakır', time: '12 dk önce' },
    { id: 3, type: 'user', message: 'Yeni kullanıcı kaydı: 3', time: '1 saat önce' },
    { id: 4, type: 'system', message: 'Sistem sağlık kontrolü tamamlandı', time: '2 saat önce' },
];

export default function AdminPage() {
    const { language } = useApp();

    const labels = {
        title: language === 'tr' ? 'Admin Paneli' : language === 'zh' ? '管理面板' : 'Admin Dashboard',
        backToSite: language === 'tr' ? 'Siteye Dön' : language === 'zh' ? '返回网站' : 'Back to Site',
        totalStories: language === 'tr' ? 'Toplam Haber' : language === 'zh' ? '总新闻数' : 'Total Stories',
        pendingReview: language === 'tr' ? 'İnceleme Bekleyen' : language === 'zh' ? '待审核' : 'Pending Review',
        activeAlerts: language === 'tr' ? 'Aktif Uyarı' : language === 'zh' ? '活跃提醒' : 'Active Alerts',
        activeUsers: language === 'tr' ? 'Aktif Kullanıcı' : language === 'zh' ? '活跃用户' : 'Active Users',
        recentActivity: language === 'tr' ? 'Son Aktivite' : language === 'zh' ? '最近活动' : 'Recent Activity',
        systemHealth: language === 'tr' ? 'Sistem Durumu' : language === 'zh' ? '系统状态' : 'System Health',
        operational: language === 'tr' ? 'Operasyonel' : language === 'zh' ? '运行正常' : 'Operational',
    };

    return (
        <div className={styles.page}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.sidebarHeader}>
                    <span className={styles.sidebarLogo}>AvoraHub</span>
                    <span className={styles.adminBadge}>Admin</span>
                </div>

                <nav className={styles.nav}>
                    <Link href="/admin" className={`${styles.navItem} ${styles.active}`}>
                        <LayoutDashboard size={18} strokeWidth={1.5} />
                        Dashboard
                    </Link>
                    <Link href="/admin" className={styles.navItem}>
                        <FileText size={18} strokeWidth={1.5} />
                        {language === 'tr' ? 'İçerik' : 'Content'}
                    </Link>
                    <Link href="/admin" className={styles.navItem}>
                        <Bell size={18} strokeWidth={1.5} />
                        {language === 'tr' ? 'Sinyaller' : 'Signals'}
                    </Link>
                    <Link href="/admin" className={styles.navItem}>
                        <Users size={18} strokeWidth={1.5} />
                        {language === 'tr' ? 'Kullanıcılar' : 'Users'}
                    </Link>
                    <Link href="/admin" className={styles.navItem}>
                        <Activity size={18} strokeWidth={1.5} />
                        {language === 'tr' ? 'Sistem' : 'System'}
                    </Link>
                    <Link href="/admin" className={styles.navItem}>
                        <Settings size={18} strokeWidth={1.5} />
                        {language === 'tr' ? 'Ayarlar' : 'Settings'}
                    </Link>
                </nav>

                <Link href="/" className={styles.backLink}>
                    <ArrowLeft size={16} strokeWidth={1.5} />
                    {labels.backToSite}
                </Link>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                <header className={styles.header}>
                    <h1 className={styles.title}>{labels.title}</h1>
                </header>

                {/* Stats Grid */}
                <div className={styles.statsGrid}>
                    <div className={styles.statCard}>
                        <div className={styles.statValue}>{stats.totalStories}</div>
                        <div className={styles.statLabel}>{labels.totalStories}</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statValue}>{stats.pendingReview}</div>
                        <div className={styles.statLabel}>{labels.pendingReview}</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statValue}>{stats.activeAlerts}</div>
                        <div className={styles.statLabel}>{labels.activeAlerts}</div>
                    </div>
                    <div className={styles.statCard}>
                        <div className={styles.statValue}>{stats.activeUsers}</div>
                        <div className={styles.statLabel}>{labels.activeUsers}</div>
                    </div>
                </div>

                {/* Content Grid */}
                <div className={styles.contentGrid}>
                    {/* Recent Activity */}
                    <section className={styles.card}>
                        <h2 className={styles.cardTitle}>{labels.recentActivity}</h2>
                        <ul className={styles.activityList}>
                            {recentActivity.map((item) => (
                                <li key={item.id} className={styles.activityItem}>
                                    <Clock size={14} strokeWidth={1.5} className={styles.activityIcon} />
                                    <span className={styles.activityMessage}>{item.message}</span>
                                    <span className={styles.activityTime}>{item.time}</span>
                                </li>
                            ))}
                        </ul>
                    </section>

                    {/* System Health */}
                    <section className={styles.card}>
                        <h2 className={styles.cardTitle}>{labels.systemHealth}</h2>
                        <div className={styles.healthList}>
                            <div className={styles.healthItem}>
                                <CheckCircle size={16} className={styles.healthOk} />
                                <span>API Gateway</span>
                                <span className={styles.healthStatus}>{labels.operational}</span>
                            </div>
                            <div className={styles.healthItem}>
                                <CheckCircle size={16} className={styles.healthOk} />
                                <span>Database</span>
                                <span className={styles.healthStatus}>{labels.operational}</span>
                            </div>
                            <div className={styles.healthItem}>
                                <CheckCircle size={16} className={styles.healthOk} />
                                <span>Intelligence Engine</span>
                                <span className={styles.healthStatus}>{labels.operational}</span>
                            </div>
                            <div className={styles.healthItem}>
                                <CheckCircle size={16} className={styles.healthOk} />
                                <span>Market Data Feed</span>
                                <span className={styles.healthStatus}>{labels.operational}</span>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
