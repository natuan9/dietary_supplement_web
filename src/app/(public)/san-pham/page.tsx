'use client';

import { useState, useEffect, Suspense } from 'react';
import { supabase } from '@/lib/supabase';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, MessageCircle, ChevronRight, Package, Loader2, Star } from 'lucide-react';
import Link from 'next/link';

function ProductListContent() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<any[]>([]);
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');
    const searchParams = useSearchParams();
    const categoryFilter = searchParams.get('cat');

    useEffect(() => {
        const fetchInitialData = async () => {
            setLoading(true);

            // Fetch Categories
            const { data: catData } = await supabase.from('categories').select('*').order('name');
            if (catData) setCategories(catData);

            // Fetch Zalo Settings
            const { data: settingsData } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (settingsData?.value) setZaloLink(settingsData.value);

            // Fetch Products
            const selectQuery = categoryFilter
                ? '*, categories!inner(name, slug)'
                : '*, categories(name, slug)';

            let query = supabase.from('products').select(selectQuery).eq('is_active', true);

            if (categoryFilter) {
                query = query.eq('categories.slug', categoryFilter);
            }

            const { data: prodData } = await query.order('name');
            if (prodData) setProducts(prodData);
            setLoading(false);
        };

        fetchInitialData();
    }, [categoryFilter]);


    return (
        <div className="pb-32">
            {/* Header / Breadcrumbs */}
            <section className="bg-accent/30 py-16 mb-12">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="space-y-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 uppercase tracking-widest">
                            <Link href="/" className="hover:text-primary transition-colors">Trang chủ</Link>
                            <ChevronRight size={12} />
                            <span className="text-secondary">Sản phẩm</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-secondary tracking-tight capitalize">
                            {categoryFilter || 'Tất cả sản phẩm'}
                        </h1>
                    </div>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col lg:flex-row gap-16">
                    {/* Sidebar Filters */}
                    <aside className="w-full lg:w-72 space-y-12 shrink-0">
                        <div>
                            <h3 className="text-xl font-bold text-secondary mb-8 flex items-center gap-3">
                                <Filter size={20} className="text-primary" />
                                Danh mục
                            </h3>
                            <div className="space-y-3">
                                <Link
                                    href="/san-pham"
                                    className={`flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all ${!categoryFilter ? 'bg-secondary text-white shadow-xl shadow-secondary/10' : 'bg-accent/50 text-gray-500 hover:bg-white hover:shadow-lg'
                                        }`}
                                >
                                    Tất cả
                                    <span className="text-xs opacity-50">→</span>
                                </Link>
                                {categories.map((cat) => (
                                    <Link
                                        key={cat.id}
                                        href={`/san-pham?cat=${cat.slug}`}
                                        className={`flex items-center justify-between px-6 py-4 rounded-2xl font-bold transition-all ${categoryFilter === cat.slug ? 'bg-secondary text-white shadow-xl shadow-secondary/10' : 'bg-accent/50 text-gray-500 hover:bg-white hover:shadow-lg'
                                            }`}
                                    >
                                        {cat.name}
                                        <span className="text-xs opacity-50">→</span>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="p-8 bg-primary rounded-[2.5rem] text-white relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-10 translate-x-10"></div>
                            <div className="relative z-10 space-y-4">
                                <p className="text-xs font-bold uppercase tracking-widest">Tư vấn miễn phí</p>
                                <h4 className="text-2xl font-bold leading-tight">Bạn chưa biết chọn sản phẩm nào?</h4>
                                <p className="text-white/80 text-sm">Chuyên gia của chúng tôi sẽ hỗ trợ bạn 24/7 qua Zalo.</p>
                                <a
                                    href={zaloLink}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block bg-white text-primary px-6 py-3 rounded-xl font-bold text-sm hover:translate-y-[-2px] transition-transform"
                                >
                                    Chat Zalo
                                </a>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1 space-y-8">
                        <div className="flex items-center justify-between pb-6 border-b border-gray-50">
                            <p className="text-sm text-gray-400 font-bold uppercase tracking-widest">Hiển thị {products.length} kết quả</p>
                            <div className="flex items-center gap-4 hidden md:flex">
                                <span className="text-xs font-bold text-gray-300">Sắp xếp theo:</span>
                                <select className="bg-transparent text-sm font-bold text-secondary focus:outline-none">
                                    <option>Mới nhất</option>
                                    <option>Giá tăng dần</option>
                                    <option>Giá giảm dần</option>
                                </select>
                            </div>
                        </div>

                        {loading ? (
                            <div className="flex flex-col items-center justify-center py-40 text-gray-300">
                                <Loader2 className="animate-spin mb-4" size={48} />
                                <p className="font-bold uppercase tracking-widest text-xs">Đang cập nhật...</p>
                            </div>
                        ) : products.length === 0 ? (
                            <div className="flex flex-col items-center justify-center py-40 text-gray-300 text-center">
                                <Package size={64} className="mb-6 opacity-20" />
                                <p className="text-2xl font-bold text-secondary">Hiện chưa có sản phẩm nào.</p>
                                <p className="mt-2 text-sm text-gray-400">Vui lòng quay lại sau hoặc chọn danh mục khác.</p>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                <AnimatePresence mode="popLayout">
                                    {products.map((product) => (
                                        <motion.div
                                            key={product.id}
                                            layout
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.9 }}
                                            whileHover={{ y: -10 }}
                                            className="bg-white rounded-[2.5rem] border border-gray-50 p-5 group hover:shadow-2xl hover:shadow-primary/5 transition-all"
                                        >
                                            <Link href={`/san-pham/${product.id}`} className="block relative aspect-square bg-accent/30 rounded-[2rem] mb-6 overflow-hidden">
                                                <img
                                                    src={product.image_url || 'https://via.placeholder.com/400'}
                                                    alt={product.name}
                                                    className="w-full h-full object-contain p-8 group-hover:scale-110 transition-transform duration-700"
                                                />
                                                <div className="absolute top-4 right-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 transition-transform">
                                                    <Star size={18} fill="currentColor" />
                                                </div>
                                            </Link>
                                            <div className="space-y-3 px-2">
                                                <p className="text-[10px] font-bold text-primary uppercase tracking-[0.2em]">{(product.categories as any)?.name || 'Cao cấp'}</p>
                                                <Link href={`/san-pham/${product.id}`} className="block text-lg font-bold text-secondary hover:text-primary transition-colors truncate">
                                                    {product.name}
                                                </Link>
                                                <div className="flex items-center justify-between pt-2">
                                                    <span className="text-xl font-bold text-secondary">
                                                        {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                                    </span>
                                                    <a
                                                        href={product.zalo_link}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        className="w-10 h-10 bg-secondary rounded-xl flex items-center justify-center text-white hover:bg-primary transition-colors shadow-lg"
                                                    >
                                                        <MessageCircle size={18} />
                                                    </a>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function ProductListPage() {
    return (
        <Suspense fallback={<div className="p-40 text-center font-bold text-gray-300 uppercase tracking-widest animate-pulse">Đang chuẩn bị dữ liệu...</div>}>
            <ProductListContent />
        </Suspense>
    );
}
