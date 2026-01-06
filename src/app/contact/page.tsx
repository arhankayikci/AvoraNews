'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function ContactPage() {
    const { language } = useApp();

    const labels = {
        title: language === 'tr' ? 'İletişim' : language === 'zh' ? '联系我们' : 'Contact',
        subtitle: language === 'tr' ? 'Size yardımcı olmak için buradayız' :
            language === 'zh' ? '我们随时为您服务' : 'We are here to help',
        name: language === 'tr' ? 'Ad Soyad' : language === 'zh' ? '姓名' : 'Full Name',
        email: language === 'tr' ? 'E-posta' : language === 'zh' ? '邮箱' : 'Email',
        message: language === 'tr' ? 'Mesaj' : language === 'zh' ? '留言' : 'Message',
        send: language === 'tr' ? 'Gönder' : language === 'zh' ? '发送' : 'Send',
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>{labels.title}</h1>
                        <p className={styles.subtitle}>{labels.subtitle}</p>
                    </header>

                    <div className={styles.grid}>
                        <div className={styles.info}>
                            <div className={styles.infoItem}>
                                <Mail size={20} strokeWidth={1.5} />
                                <span>contact@avorahub.com</span>
                            </div>
                            <div className={styles.infoItem}>
                                <MapPin size={20} strokeWidth={1.5} />
                                <span>İstanbul, Türkiye</span>
                            </div>
                        </div>

                        <form className={styles.form}>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.name}</label>
                                <input type="text" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.email}</label>
                                <input type="email" className={styles.input} />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.message}</label>
                                <textarea className={styles.textarea} rows={5} />
                            </div>
                            <button type="submit" className={styles.submitBtn}>{labels.send}</button>
                        </form>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
