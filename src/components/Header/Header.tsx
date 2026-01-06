'use client';

import { useState, useRef, useEffect } from 'react';
import { Search, ChevronDown, Sun, Moon, X, Menu } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import styles from './Header.module.css';

const languages = [
    { code: 'tr', label: 'Türkçe', short: 'TR' },
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'zh', label: '中文', short: 'ZH' },
] as const;

export default function Header() {
    const { theme, toggleTheme, language, setLanguage, t } = useApp();
    const [langOpen, setLangOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchValue, setSearchValue] = useState('');
    const langRef = useRef<HTMLDivElement>(null);
    const searchRef = useRef<HTMLInputElement>(null);

    const currentLang = languages.find(l => l.code === language) || languages[0];

    const navLinks = [
        { href: '/', label: language === 'tr' ? 'Ana Sayfa' : language === 'zh' ? '首页' : 'Home' },
        { href: '/markets', label: language === 'tr' ? 'Piyasalar' : language === 'zh' ? '市场' : 'Markets' },
        { href: '/analysis', label: language === 'tr' ? 'Analiz' : language === 'zh' ? '分析' : 'Analysis' },
        { href: '/reports', label: language === 'tr' ? 'Raporlar' : language === 'zh' ? '报告' : 'Reports' },
    ];

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (langRef.current && !langRef.current.contains(event.target as Node)) {
                setLangOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        if (searchOpen && searchRef.current) {
            searchRef.current.focus();
        }
    }, [searchOpen]);

    // Close mobile menu on route change
    useEffect(() => {
        setMobileMenuOpen(false);
    }, []);

    return (
        <>
            <header className={styles.header}>
                <div className={styles.container}>
                    {/* Left - Logo */}
                    <div className={styles.left}>
                        <a href="/" className={styles.logo}>
                            <span className={styles.logoText}>AvoraHub</span>
                        </a>
                    </div>

                    {/* Center - Navigation (Desktop) */}
                    <nav className={styles.nav}>
                        {navLinks.map(link => (
                            <a key={link.href} href={link.href} className={styles.navLink}>
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    {/* Right - Actions */}
                    <div className={styles.right}>
                        {/* Search (Desktop) */}
                        <div className={`${styles.searchWrapper} ${styles.desktopOnly}`}>
                            {searchOpen ? (
                                <div className={styles.searchExpanded}>
                                    <input
                                        ref={searchRef}
                                        type="text"
                                        value={searchValue}
                                        onChange={(e) => setSearchValue(e.target.value)}
                                        placeholder={t('search')}
                                        className={styles.searchInput}
                                    />
                                    <button
                                        className={styles.searchClose}
                                        onClick={() => {
                                            setSearchOpen(false);
                                            setSearchValue('');
                                        }}
                                    >
                                        <X size={16} strokeWidth={1.5} />
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className={styles.searchButton}
                                    onClick={() => setSearchOpen(true)}
                                >
                                    <Search size={18} strokeWidth={1.5} />
                                </button>
                            )}
                        </div>

                        {/* Theme Toggle */}
                        <button
                            className={styles.themeButton}
                            onClick={toggleTheme}
                            title={theme === 'light' ? 'Dark mode' : 'Light mode'}
                        >
                            {theme === 'light' ? (
                                <Moon size={18} strokeWidth={1.5} />
                            ) : (
                                <Sun size={18} strokeWidth={1.5} />
                            )}
                        </button>

                        {/* Language (Desktop) */}
                        <div className={`${styles.langWrapper} ${styles.desktopOnly}`} ref={langRef}>
                            <button
                                className={styles.langButton}
                                onClick={() => setLangOpen(!langOpen)}
                            >
                                <span>{currentLang.short}</span>
                                <ChevronDown size={14} strokeWidth={2} className={`${styles.langArrow} ${langOpen ? styles.open : ''}`} />
                            </button>

                            {langOpen && (
                                <div className={styles.langDropdown}>
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            className={`${styles.langOption} ${lang.code === language ? styles.active : ''}`}
                                            onClick={() => {
                                                setLanguage(lang.code);
                                                setLangOpen(false);
                                            }}
                                        >
                                            <span>{lang.label}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sign In (Desktop) */}
                        <a href="/login" className={`${styles.signInLink} ${styles.desktopOnly}`}>
                            {t('signIn')}
                        </a>

                        {/* Mobile Menu Button */}
                        <button
                            className={styles.mobileMenuBtn}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            {mobileMenuOpen && (
                <div className={styles.mobileMenu}>
                    <nav className={styles.mobileNav}>
                        {navLinks.map(link => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={styles.mobileNavLink}
                                onClick={() => setMobileMenuOpen(false)}
                            >
                                {link.label}
                            </a>
                        ))}
                    </nav>

                    <div className={styles.mobileActions}>
                        {/* Language Selector */}
                        <div className={styles.mobileLangRow}>
                            {languages.map((lang) => (
                                <button
                                    key={lang.code}
                                    className={`${styles.mobileLangBtn} ${lang.code === language ? styles.active : ''}`}
                                    onClick={() => setLanguage(lang.code)}
                                >
                                    {lang.short}
                                </button>
                            ))}
                        </div>

                        <a href="/login" className={styles.mobileSignIn}>
                            {t('signIn')}
                        </a>
                    </div>
                </div>
            )}
        </>
    );
}
