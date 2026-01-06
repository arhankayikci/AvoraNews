'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function TermsPage() {
    const { language } = useApp();

    const content = {
        title: language === 'tr' ? 'Kullanım Şartları' : language === 'zh' ? '使用条款' : 'Terms of Service',
        lastUpdated: language === 'tr' ? 'Son Güncelleme: 1 Ocak 2026' :
            language === 'zh' ? '最后更新：2026年1月1日' : 'Last Updated: January 1, 2026',
        sections: language === 'tr' ? [
            { title: 'Hizmet Kullanımı', text: 'AvoraHub platformunu kullanarak bu şartları kabul etmiş olursunuz. Platform yalnızca yasal ve izin verilen amaçlar için kullanılabilir.' },
            { title: 'Hesap Sorumluluğu', text: 'Hesabınızın güvenliğinden ve hesabınız altında gerçekleştirilen tüm aktivitelerden sorumlusunuz. Şifrenizi gizli tutmalısınız.' },
            { title: 'Fikri Mülkiyet', text: 'Platform üzerindeki tüm içerik, analizler ve veriler AvoraHub\'ın fikri mülkiyetidir. İzinsiz kopyalama veya dağıtım yasaktır.' },
            { title: 'Sorumluluk Reddi', text: 'Platform üzerinden sunulan bilgiler yalnızca bilgilendirme amaçlıdır ve yatırım tavsiyesi niteliği taşımaz.' },
            { title: 'Şartlardaki Değişiklikler', text: 'Bu şartları önceden haber vermeksizin değiştirme hakkımızı saklı tutarız. Önemli değişiklikler e-posta ile bildirilecektir.' },
        ] : language === 'zh' ? [
            { title: '服务使用', text: '使用AvoraHub平台即表示您接受这些条款。该平台只能用于合法和允许的目的。' },
            { title: '账户责任', text: '您对账户安全和账户下的所有活动负责。您必须保密您的密码。' },
            { title: '知识产权', text: '平台上的所有内容、分析和数据是AvoraHub的知识产权。未经许可禁止复制或分发。' },
            { title: '免责声明', text: '通过平台提供的信息仅供参考，不构成投资建议。' },
            { title: '条款变更', text: '我们保留随时更改这些条款的权利，恕不另行通知。重大变更将通过电子邮件通知。' },
        ] : [
            { title: 'Service Usage', text: 'By using the AvoraHub platform, you agree to these terms. The platform may only be used for legal and permitted purposes.' },
            { title: 'Account Responsibility', text: 'You are responsible for the security of your account and all activities under your account. You must keep your password confidential.' },
            { title: 'Intellectual Property', text: 'All content, analyses, and data on the platform are the intellectual property of AvoraHub. Unauthorized copying or distribution is prohibited.' },
            { title: 'Disclaimer', text: 'Information provided through the platform is for informational purposes only and does not constitute investment advice.' },
            { title: 'Changes to Terms', text: 'We reserve the right to change these terms at any time without prior notice. Significant changes will be communicated via email.' },
        ],
    };

    return (
        <>
            <Header />
            <main className={styles.main}>
                <div className={styles.container}>
                    <header className={styles.header}>
                        <h1 className={styles.title}>{content.title}</h1>
                        <p className={styles.lastUpdated}>{content.lastUpdated}</p>
                    </header>

                    <div className={styles.content}>
                        {content.sections.map((section, i) => (
                            <section key={i} className={styles.section}>
                                <h2 className={styles.sectionTitle}>{section.title}</h2>
                                <p className={styles.text}>{section.text}</p>
                            </section>
                        ))}
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
}
