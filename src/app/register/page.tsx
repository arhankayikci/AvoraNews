'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function RegisterPage() {
    const { language } = useApp();
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        company: '',
        password: '',
    });

    const labels = {
        title: language === 'tr' ? 'Hesap Oluştur' : language === 'zh' ? '创建账户' : 'Create Account',
        subtitle: language === 'tr' ? 'Küresel hammadde istihbaratına erişin' :
            language === 'zh' ? '访问全球原材料情报' : 'Access global raw materials intelligence',
        firstName: language === 'tr' ? 'Ad' : language === 'zh' ? '名' : 'First Name',
        lastName: language === 'tr' ? 'Soyad' : language === 'zh' ? '姓' : 'Last Name',
        email: language === 'tr' ? 'İş E-postası' : language === 'zh' ? '工作邮箱' : 'Work Email',
        company: language === 'tr' ? 'Şirket' : language === 'zh' ? '公司' : 'Company',
        password: language === 'tr' ? 'Şifre' : language === 'zh' ? '密码' : 'Password',
        submit: language === 'tr' ? 'Ücretsiz Başla' : language === 'zh' ? '免费开始' : 'Start Free',
        haveAccount: language === 'tr' ? 'Zaten hesabınız var mı?' : language === 'zh' ? '已有账户？' : 'Already have an account?',
        signIn: language === 'tr' ? 'Giriş Yap' : language === 'zh' ? '登录' : 'Sign In',
        features: language === 'tr' ? 'Üyelik Avantajları' : language === 'zh' ? '会员优势' : 'Membership Benefits',
    };

    const benefits = language === 'tr'
        ? ['Gerçek zamanlı piyasa verileri', 'Kişiselleştirilmiş uyarılar', 'Derinlemesine analiz raporları', 'Özel hesaplayıcılar']
        : language === 'zh'
            ? ['实时市场数据', '个性化提醒', '深度分析报告', '专业计算器']
            : ['Real-time market data', 'Personalized alerts', 'In-depth analysis reports', 'Professional calculators'];

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    name: `${formData.firstName} ${formData.lastName}`,
                    email: formData.email,
                    password: formData.password,
                    company: formData.company,
                }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || 'Registration failed');
            }

            // Redirect to login on success
            router.push('/login?registered=true');
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={styles.page}>
            {/* Left - Benefits */}
            <div className={styles.left}>
                <Link href="/" className={styles.logo}>AvoraHub</Link>

                <div className={styles.benefits}>
                    <h2 className={styles.benefitsTitle}>{labels.features}</h2>
                    <ul className={styles.benefitsList}>
                        {benefits.map((benefit, i) => (
                            <li key={i} className={styles.benefitItem}>
                                <span className={styles.checkIcon}>✓</span>
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                <p className={styles.tagline}>
                    {language === 'tr'
                        ? 'Piyasadan önce pozisyon alın.'
                        : language === 'zh'
                            ? '在市场之前定位。'
                            : 'Position yourself before the market.'}
                </p>
            </div>

            {/* Right - Form */}
            <div className={styles.right}>
                <div className={styles.formContainer}>
                    <h1 className={styles.title}>{labels.title}</h1>
                    <p className={styles.subtitle}>{labels.subtitle}</p>

                    {error && <div className={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit} className={styles.form}>
                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.firstName}</label>
                                <input
                                    type="text"
                                    value={formData.firstName}
                                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                    className={styles.input}
                                    required
                                    disabled={loading}
                                />
                            </div>
                            <div className={styles.field}>
                                <label className={styles.label}>{labels.lastName}</label>
                                <input
                                    type="text"
                                    value={formData.lastName}
                                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                    className={styles.input}
                                    required
                                    disabled={loading}
                                />
                            </div>
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>{labels.email}</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                className={styles.input}
                                placeholder="name@company.com"
                                required
                                disabled={loading}
                            />
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>{labels.company}</label>
                            <input
                                type="text"
                                value={formData.company}
                                onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                className={styles.input}
                                disabled={loading}
                            />
                        </div>

                        <div className={styles.field}>
                            <label className={styles.label}>{labels.password}</label>
                            <input
                                type="password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                className={styles.input}
                                placeholder="••••••••"
                                required
                                disabled={loading}
                            />
                        </div>

                        <button type="submit" className={styles.submitBtn} disabled={loading}>
                            {loading ? <Loader2 className={styles.spinner} /> : labels.submit}
                        </button>
                    </form>

                    <p className={styles.signInText}>
                        {labels.haveAccount}{' '}
                        <Link href="/login" className={styles.signInLink}>{labels.signIn}</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
