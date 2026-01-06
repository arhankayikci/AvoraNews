'use client';

import { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function LoginPage() {
    const { language } = useApp();
    const router = useRouter();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const title = language === 'tr' ? 'Giriş Yap' : language === 'zh' ? '登录' : 'Sign In';
    const subtitle = language === 'tr' ? 'Hammadde istihbaratına erişin' :
        language === 'zh' ? '访问原材料情报' : 'Access raw materials intelligence';
    const emailLabel = language === 'tr' ? 'E-posta' : language === 'zh' ? '电子邮件' : 'Email';
    const passwordLabel = language === 'tr' ? 'Şifre' : language === 'zh' ? '密码' : 'Password';
    const submitLabel = language === 'tr' ? 'Giriş Yap' : language === 'zh' ? '登录' : 'Sign In';
    const registerText = language === 'tr' ? 'Hesabınız yok mu?' : language === 'zh' ? '没有账户？' : "Don't have an account?";
    const registerLink = language === 'tr' ? 'Kayıt Ol' : language === 'zh' ? '注册' : 'Register';
    const errorMessages = {
        credentials: language === 'tr' ? 'Geçersiz e-posta veya şifre' :
            language === 'zh' ? '无效的电子邮件或密码' : 'Invalid email or password',
        default: language === 'tr' ? 'Bir hata oluştu' : language === 'zh' ? '发生错误' : 'An error occurred',
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const result = await signIn('credentials', {
                email,
                password,
                redirect: false,
            });

            if (result?.error) {
                setError(errorMessages.credentials);
            } else {
                router.push('/dashboard');
            }
        } catch {
            setError(errorMessages.default);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            <div className={styles.container}>
                <Link href="/" className={styles.logo}>
                    AvoraHub
                </Link>

                <div className={styles.card}>
                    <h1 className={styles.title}>{title}</h1>
                    <p className={styles.subtitle}>{subtitle}</p>

                    {error && <div className={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.field}>
                            <label className={styles.label}>{emailLabel}</label>
                            <div className={styles.inputWrapper}>
                                <Mail size={18} strokeWidth={1.5} className={styles.inputIcon} />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className={styles.input}
                                    placeholder="name@company.com"
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>{passwordLabel}</label>
                            <div className={styles.inputWrapper}>
                                <Lock size={18} strokeWidth={1.5} className={styles.inputIcon} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={styles.input}
                                    placeholder="••••••••"
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            {loading ? (
                                <Loader2 size={18} className={styles.spinner} />
                            ) : (
                                <>
                                    {submitLabel}
                                    <ArrowRight size={18} strokeWidth={2} />
                                </>
                            )}
                        </button>
                    </form>

                    <p className={styles.registerText}>
                        {registerText}{' '}
                        <Link href="/register" className={styles.registerLink}>
                            {registerLink}
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
