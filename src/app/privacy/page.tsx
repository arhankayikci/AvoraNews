'use client';

import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { useApp } from '@/context/AppContext';
import styles from './page.module.css';

export default function PrivacyPage() {
    const { language } = useApp();

    const content = {
        title: language === 'tr' ? 'Gizlilik Politikası' : language === 'zh' ? '隐私政策' : 'Privacy Policy',
        lastUpdated: language === 'tr' ? 'Son Güncelleme: 1 Ocak 2026' :
            language === 'zh' ? '最后更新：2026年1月1日' : 'Last Updated: January 1, 2026',
        sections: language === 'tr' ? [
            { title: 'Veri Toplama', text: 'AvoraHub, hizmetlerimizi sunmak için gerekli olan minimum düzeyde kişisel veri toplar. Bu veriler hesap bilgileri, kullanım istatistikleri ve tercihlerinizi içerir.' },
            { title: 'Veri Kullanımı', text: 'Toplanan veriler yalnızca platformun işlevselliğini sağlamak, kişiselleştirilmiş içerik sunmak ve hizmet kalitemizi artırmak için kullanılır.' },
            { title: 'Veri Güvenliği', text: 'Verilerinizi endüstri standardı şifreleme ve güvenlik protokolleri ile koruyoruz. Üçüncü taraflarla izniniz olmadan veri paylaşımı yapmıyoruz.' },
            { title: 'Çerezler', text: 'Platform, kullanıcı deneyimini iyileştirmek için çerezler kullanır. Tarayıcı ayarlarınızdan çerez tercihlerinizi yönetebilirsiniz.' },
            { title: 'Haklarınız', text: 'Kişisel verilerinize erişim, düzeltme veya silme talep etme hakkına sahipsiniz. İletişim sayfamızdan bize ulaşabilirsiniz.' },
        ] : language === 'zh' ? [
            { title: '数据收集', text: 'AvoraHub收集提供服务所需的最少个人数据。这包括账户信息、使用统计和您的偏好设置。' },
            { title: '数据使用', text: '收集的数据仅用于确保平台功能、提供个性化内容和提高服务质量。' },
            { title: '数据安全', text: '我们使用行业标准加密和安全协议保护您的数据。未经您的同意，我们不会与第三方共享数据。' },
            { title: 'Cookie', text: '平台使用Cookie来改善用户体验。您可以通过浏览器设置管理Cookie偏好。' },
            { title: '您的权利', text: '您有权访问、更正或删除您的个人数据。请通过联系页面与我们联系。' },
        ] : [
            { title: 'Data Collection', text: 'AvoraHub collects the minimum personal data necessary to provide our services. This includes account information, usage statistics, and your preferences.' },
            { title: 'Data Usage', text: 'Collected data is used solely to ensure platform functionality, provide personalized content, and improve our service quality.' },
            { title: 'Data Security', text: 'We protect your data with industry-standard encryption and security protocols. We do not share data with third parties without your consent.' },
            { title: 'Cookies', text: 'The platform uses cookies to improve user experience. You can manage your cookie preferences through your browser settings.' },
            { title: 'Your Rights', text: 'You have the right to access, correct, or delete your personal data. Please contact us through our contact page.' },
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
