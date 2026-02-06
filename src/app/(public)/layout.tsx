'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import {
    Menu,
    X,
    Search,
    Facebook,
    Instagram,
    Mail,
    MessageCircle,
    ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');
    const pathname = usePathname();

    useEffect(() => {
        const fetchSettings = async () => {
            const { data } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (data?.value) {
                setZaloLink(data.value);
            }
        };
        fetchSettings();
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Sản phẩm', href: '/san-pham' },
        { name: 'Kiến thức', href: '/kien-thuc' },
        { name: 'Giới thiệu', href: '/gioi-thieu' },
        { name: 'Liên hệ', href: '/lien-he' },
    ];

    return (
        <div className="flex flex-col min-h-screen selection:bg-primary selection:text-white">
            {/* Header */}
            <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-2' : 'bg-transparent py-4'
                }`}>
                <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 group">
                        <Image
                            src="/images/logo-transparent.png"
                            alt="VITA-CARE Logo"
                            width={120}
                            height={120}
                            className="object-contain h-14 md:h-20 w-auto group-hover:scale-105 transition-transform"
                        />
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden lg:flex items-center gap-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-sm font-bold transition-colors hover:text-primary ${pathname === link.href ? 'text-primary' : 'text-secondary'
                                    }`}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    <div className="hidden lg:flex items-center gap-4">
                        <button className="p-2 text-secondary hover:text-primary transition-colors">
                            <Search size={20} />
                        </button>
                        <a
                            href={zaloLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-primary text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-primary/20 hover:translate-y-[-2px] hover:shadow-primary/30 active:scale-95 transition-all"
                        >
                            <MessageCircle size={16} />
                            Chat Zalo
                        </a>
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden p-2 text-secondary"
                        onClick={() => setMobileMenuOpen(true)}
                    >
                        <Menu size={24} />
                    </button>
                </div>
            </header>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-[60] bg-white flex flex-col md:hidden"
                    >
                        <div className="p-4 flex justify-between items-center border-b border-border-custom">
                            <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3">
                                <Image
                                    src="/images/logo-transparent.png"
                                    alt="VITA-CARE Logo"
                                    width={80}
                                    height={80}
                                    className="object-contain h-16 w-auto"
                                />
                            </Link>
                            <button onClick={() => setMobileMenuOpen(false)} className="p-2 text-secondary">
                                <X size={24} />
                            </button>
                        </div>
                        <nav className="flex-1 p-6 space-y-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="block text-2xl font-bold text-secondary hover:text-primary"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-6 border-t border-border-custom">
                                <a
                                    href={zaloLink}
                                    className="w-full bg-primary text-white p-4 rounded-xl flex items-center justify-center gap-3 font-bold text-lg"
                                >
                                    <MessageCircle size={20} />
                                    Tư vấn Zalo ngay
                                </a>
                            </div>
                        </nav>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Content */}
            <main className="flex-1 pt-28">
                {children}
            </main>

            {/* Footer */}
            <footer className="bg-secondary text-white pt-20 pb-10">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                        <div className="space-y-6">
                            <Link href="/" className="flex items-center gap-3">
                                <div className="bg-white p-2 rounded-xl text-white shadow-lg shadow-primary/20">
                                    <Image
                                        src="/images/logo-transparent.png"
                                        alt="VITA-CARE Logo"
                                        width={140}
                                        height={140}
                                        className="object-contain h-28 w-auto"
                                    />
                                </div>
                            </Link>
                            <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                                Chuyên cung cấp các dòng thực phẩm chức năng cao cấp, nhập khẩu chính hãng, vì một cộng đồng Việt Nam khỏe mạnh hơn mỗi ngày.
                            </p>
                            <div className="flex gap-4">
                                {[Facebook, Instagram, Mail].map((Icon, idx) => (
                                    <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                                        <Icon size={20} />
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Sản phẩm chính</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                <li><Link href="/san-pham?cat=vitamins" className="hover:text-primary transition-colors">Vitamins & Khoáng chất</Link></li>
                                <li><Link href="/san-pham?cat=xuong-khop" className="hover:text-primary transition-colors">Hỗ trợ Xương khớp</Link></li>
                                <li><Link href="/san-pham?cat=tim-mach" className="hover:text-primary transition-colors">Sức khỏe Tim mạch</Link></li>
                                <li><Link href="/san-pham?cat=lam-dep" className="hover:text-primary transition-colors">Chăm sóc Sắc đẹp</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-lg mb-6">Liên kết hữu ích</h4>
                            <ul className="space-y-4 text-gray-400 text-sm">
                                <li><Link href="/kien-thuc" className="hover:text-primary transition-colors">Kiến thức sức khỏe</Link></li>
                                <li><Link href="/gioi-thieu" className="hover:text-primary transition-colors">Về VITA-CARE</Link></li>
                                <li><Link href="/chinh-sach" className="hover:text-primary transition-colors">Chính sách giao hàng</Link></li>
                                <li><Link href="/bao-mat" className="hover:text-primary transition-colors">Bảo mật thông tin</Link></li>
                            </ul>
                        </div>

                        <div className="space-y-6">
                            <h4 className="font-bold text-lg mb-6">Đăng ký nhận tin</h4>
                            <p className="text-gray-400 text-sm">Nhận thông tin ưu đãi và kiến thức sức khỏe mới nhất.</p>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="Email của bạn"
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary transition-all"
                                />
                                <button className="absolute right-2 top-2 bottom-2 bg-primary px-3 rounded-md hover:bg-primary/90 transition-all">
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-white/10 text-center">
                        <p className="text-gray-500 text-xs text-balance">
                            © 2024 VITA-CARE Pharmaceutical Co. All rights reserved. Designed for Excellence.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}
