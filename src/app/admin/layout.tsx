'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import {
    LayoutDashboard,
    Package,
    FileText,
    LogOut,
    User,
    Menu,
    X,
    ChevronRight,
    Tags,
    Settings
} from 'lucide-react';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [loading, setLoading] = useState(true);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session && pathname !== '/admin/login') {
                router.push('/admin/login');
            } else {
                setLoading(false);
            }
        };
        checkUser();
    }, [router, pathname]);

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/admin/login');
    };

    if (loading && pathname !== '/admin/login') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-accent">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
        );
    }

    if (pathname === '/admin/login') {
        return <>{children}</>;
    }

    const navItems = [
        { name: 'Tổng quan', href: '/admin/dashboard', icon: LayoutDashboard },
        { name: 'Danh mục', href: '/admin/categories', icon: Tags },
        { name: 'Sản phẩm', href: '/admin/products', icon: Package },
        { name: 'Bài viết Blog', href: '/admin/blogs', icon: FileText },
        { name: 'Cấu hình', href: '/admin/settings', icon: Settings },
    ];

    return (
        <div className="min-h-screen bg-gray-50 flex">
            {/* Sidebar for Desktop */}
            <aside className="hidden md:flex flex-col w-64 bg-secondary text-white">
                <div className="p-6">
                    <h2 className="text-xl font-black text-primary flex items-center gap-2 uppercase tracking-tight">
                        VITA-CARE
                    </h2>
                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-bold">Administrator</p>
                </div>

                <nav className="flex-1 px-4 py-4 space-y-1">
                    {navItems.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${pathname === item.href
                                ? 'bg-primary text-white shadow-md'
                                : 'text-gray-400 hover:bg-white/5 hover:text-white'
                                }`}
                        >
                            <item.icon size={20} />
                            <span className="font-medium text-sm">{item.name}</span>
                            {pathname === item.href && (
                                <ChevronRight size={16} className="ml-auto" />
                            )}
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-3 w-full px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-400/5 rounded-lg transition-all"
                    >
                        <LogOut size={20} />
                        <span className="font-medium text-sm">Đăng xuất</span>
                    </button>
                </div>
            </aside>

            {/* Mobile Header */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="md:hidden flex items-center justify-between px-4 h-16 bg-white border-b border-border-custom sticky top-0 z-30">
                    <button onClick={() => setSidebarOpen(true)} className="p-2 text-secondary">
                        <Menu size={24} />
                    </button>
                    <span className="font-black text-secondary uppercase tracking-tight">VITA-CARE Admin</span>
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                        <User size={20} className="text-secondary" />
                    </div>
                </header>

                {/* Mobile Sidebar Overlay */}
                {sidebarOpen && (
                    <div className="fixed inset-0 z-40 md:hidden">
                        <div className="fixed inset-0 bg-black/50" onClick={() => setSidebarOpen(false)}></div>
                        <aside className="fixed inset-y-0 left-0 w-64 bg-secondary text-white flex flex-col z-50">
                            <div className="p-6 flex items-center justify-between">
                                <h2 className="text-xl font-black text-primary uppercase tracking-tight">VITA-CARE</h2>
                                <button onClick={() => setSidebarOpen(false)} className="text-gray-400 hover:text-white">
                                    <X size={24} />
                                </button>
                            </div>
                            <nav className="flex-1 px-4 py-4 space-y-1">
                                {navItems.map((item) => (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={() => setSidebarOpen(false)}
                                        className={`flex items-center gap-3 px-4 py-3 rounded-lg ${pathname === item.href ? 'bg-primary text-white' : 'text-gray-400'
                                            }`}
                                    >
                                        <item.icon size={20} />
                                        <span className="font-medium">{item.name}</span>
                                    </Link>
                                ))}
                            </nav>
                            <div className="p-4 border-t border-white/10">
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-3 w-full px-4 py-3 text-gray-400"
                                >
                                    <LogOut size={20} />
                                    <span>Đăng xuất</span>
                                </button>
                            </div>
                        </aside>
                    </div>
                )}

                {/* Main Content Area */}
                <main className="flex-1 overflow-auto p-4 md:p-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
