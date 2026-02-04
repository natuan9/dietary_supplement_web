'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Package, FileText, ShoppingCart, Users } from 'lucide-react';

export default function DashboardPage() {
    const [stats, setStats] = useState({
        products: 0,
        blogs: 0,
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            const [productsRes, blogsRes] = await Promise.all([
                supabase.from('products').select('*', { count: 'exact', head: true }),
                supabase.from('blogs').select('*', { count: 'exact', head: true }),
            ]);

            setStats({
                products: productsRes.count || 0,
                blogs: blogsRes.count || 0,
            });
            setLoading(false);
        };

        fetchStats();
    }, []);

    const statCards = [
        { title: 'Sản phẩm', value: stats.products, icon: Package, color: 'text-blue-600', bg: 'bg-blue-100' },
        { title: 'Bài viết Blog', value: stats.blogs, icon: FileText, color: 'text-emerald-600', bg: 'bg-emerald-100' },
        { title: 'Ước lượng KH', value: 'Chưa có', icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
        { title: 'Zalo Clicks', value: 'Chưa có', icon: ShoppingCart, color: 'text-orange-600', bg: 'bg-orange-100' },
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-secondary">Bảng điều khiển</h1>
                <p className="text-gray-500">Chào mừng quay trở lại, Admin!</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat, idx) => (
                    <div key={idx} className="bg-white p-6 rounded-xl border border-border-custom shadow-sm flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center`}>
                            <stat.icon size={24} className={stat.color} />
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                            <h3 className="text-2xl font-bold text-secondary">
                                {loading ? '...' : stat.value}
                            </h3>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                <div className="bg-white p-6 rounded-xl border border-border-custom shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Hoạt động gần đây</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-3 p-3 bg-accent rounded-lg">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                            <p className="text-sm text-gray-600">Hệ thống sẵn sàng cho quản lý sản phẩm.</p>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-accent rounded-lg">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <p className="text-sm text-gray-600">Phân quyền Admin đã được thiết lập.</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-border-custom shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Phím tắt nhanh</h3>
                    <div className="grid grid-cols-2 gap-4">
                        <button className="p-4 border border-dashed border-border-custom rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all text-gray-600 text-left">
                            + Thêm sản phẩm mới
                        </button>
                        <button className="p-4 border border-dashed border-border-custom rounded-lg text-sm font-medium hover:border-primary hover:text-primary transition-all text-gray-600 text-left">
                            + Viết bài blog mới
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
