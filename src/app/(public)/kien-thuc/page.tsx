'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Calendar, ArrowRight, Loader2, Tags, ChevronRight, Clock } from 'lucide-react';
import Link from 'next/link';

export default function BlogListPage() {
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [categories, setCategories] = useState<any[]>([]);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    useEffect(() => {
        const fetchInitialData = async () => {
            setLoading(true);

            // Fetch Categories
            const { data: catData } = await supabase.from('categories').select('*').order('name');
            if (catData) setCategories(catData);

            // Fetch Blogs
            const selectQuery = activeCategory
                ? '*, categories!inner(name, slug)'
                : '*, categories(name, slug)';

            let query = supabase.from('blogs').select(selectQuery).eq('is_active', true).order('created_at', { ascending: false });

            if (activeCategory) {
                query = query.eq('categories.slug', activeCategory);
            }

            const { data: blogData } = await query;
            if (blogData) setBlogs(blogData);
            setLoading(false);
        };

        fetchInitialData();
    }, [activeCategory]);


    return (
        <div className="pb-32">
            {/* Header Section */}
            <section className="bg-secondary p-12 md:p-24 overflow-hidden relative mb-20">
                <div className="absolute top-0 right-0 w-full h-full opacity-5 pointer-events-none">
                    <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-primary rounded-full blur-[120px]"></div>
                </div>
                <div className="container mx-auto px-4 md:px-6 relative z-10 text-center space-y-6">
                    <div className="inline-flex items-center gap-2 text-[10px] font-bold text-primary uppercase tracking-[0.3em] mb-4">
                        Health Insights Center
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold !text-white tracking-tight">Kiến Thức Sức Khỏe</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium text-lg">
                        Khám phá những thông tin khoa học, lối sống và dinh dưỡng được chia sẻ bởi đội ngũ chuyên gia VITA-CARE.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-6">
                {/* Category Navigation */}
                <div className="flex flex-wrap items-center justify-center gap-6 mb-20">
                    <button
                        onClick={() => setActiveCategory(null)}
                        className={`px-10 py-5 rounded-[2rem] font-bold text-sm transition-all border-2 ${!activeCategory
                            ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/20 scale-105'
                            : 'bg-white border-gray-50 text-gray-400 hover:border-primary hover:text-primary hover:shadow-xl'
                            }`}
                    >
                        Tất cả
                    </button>
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.slug)}
                            className={`px-10 py-5 rounded-[2rem] font-bold text-sm transition-all border-2 ${activeCategory === cat.slug
                                ? 'bg-primary border-primary text-white shadow-2xl shadow-primary/20 scale-105'
                                : 'bg-white border-gray-50 text-gray-400 hover:border-primary hover:text-primary hover:shadow-xl'
                                }`}
                        >
                            {cat.name}
                        </button>
                    ))}
                </div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center py-40 text-gray-300">
                        <Loader2 className="animate-spin mb-4" size={48} />
                        <p className="font-bold uppercase tracking-widest text-xs">Đang tải kiến thức mới...</p>
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="text-center py-40 space-y-6">
                        <FileText size={64} className="mx-auto mb-6 opacity-10" />
                        <p className="text-2xl font-bold text-secondary italic">Đang cập nhật bài viết...</p>
                        <button onClick={() => setActiveCategory('Tất cả')} className="text-primary font-bold hover:underline">Xem tất cả bài viết</button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
                        <AnimatePresence mode="popLayout">
                            {blogs.map((blog) => (
                                <motion.article
                                    key={blog.id}
                                    layout
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="bg-white rounded-[3.5rem] overflow-hidden border border-gray-50 flex flex-col group hover:shadow-2xl hover:shadow-primary/5 transition-all"
                                >
                                    <Link href={`/kien-thuc/${blog.slug}`} className="block h-72 overflow-hidden relative">
                                        <img
                                            src={blog.thumbnail || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000'}
                                            alt={blog.title}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                                        />
                                        <div className="absolute top-8 left-8 px-5 py-2 bg-white/90 backdrop-blur-sm rounded-full text-[10px] font-bold text-secondary uppercase tracking-widest">
                                            {(blog.categories as any)?.name || 'Sức khỏe'}
                                        </div>
                                    </Link>
                                    <div className="p-12 space-y-8 flex-1 flex flex-col justify-between">
                                        <div className="space-y-6">
                                            <div className="flex items-center gap-6 text-[10px] font-bold text-gray-300 uppercase tracking-widest leading-none">
                                                <div className="flex items-center gap-2">
                                                    <Calendar size={14} className="text-primary" />
                                                    {new Date(blog.created_at).toLocaleDateString('vi-VN')}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Clock size={14} className="text-primary" />
                                                    5 phút đọc
                                                </div>
                                            </div>
                                            <Link href={`/kien-thuc/${blog.slug}`} className="block text-2xl font-bold text-secondary hover:text-primary transition-colors leading-snug">
                                                {blog.title}
                                            </Link>
                                            <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed font-medium">
                                                {blog.summary}
                                            </p>
                                        </div>
                                        <Link href={`/kien-thuc/${blog.slug}`} className="inline-flex items-center gap-4 font-bold text-secondary group/btn uppercase text-xs tracking-widest">
                                            Đọc chi tiết
                                            <div className="w-10 h-10 rounded-2xl bg-accent flex items-center justify-center group-hover/btn:bg-primary group-hover/btn:text-white transition-all shadow-sm">
                                                <ArrowRight size={18} />
                                            </div>
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    </div>
                )}
            </div>

            {/* Newsletter / CTA for Health News */}
            <section className="container mx-auto px-4 md:px-6 mt-32">
                <div className="bg-accent/50 p-16 md:p-32 rounded-[4rem] flex flex-col items-center text-center space-y-10 relative overflow-hidden">
                    <div className="absolute -top-20 -left-20 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
                    <h2 className="text-4xl font-bold text-secondary max-w-2xl leading-tight">Đừng bỏ lỡ những kiến thức sống khỏe mới nhất</h2>
                    <div className="w-full max-w-md relative">
                        <input
                            type="email"
                            placeholder="Email của bạn"
                            className="w-full bg-white border border-gray-100 rounded-3xl px-8 py-6 text-sm focus:outline-none shadow-sm focus:border-primary transition-all"
                        />
                        <button className="absolute right-3 top-3 bottom-3 bg-secondary text-white px-8 rounded-2xl font-bold text-sm hover:bg-primary transition-all">
                            Đăng ký
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
