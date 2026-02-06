'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { Calendar, ArrowLeft, Tag, Share2, Facebook, Twitter, Link as LinkIcon, Clock, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function BlogDetailClient({ blog }: { blog: any }) {
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');

    useEffect(() => {
        const fetchZalo = async () => {
            const { data } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (data?.value) setZaloLink(data.value);
        };
        fetchZalo();
    }, []);

    return (
        <div className="pb-32">
            {/* Hero Header Section */}
            <section className="relative h-[60vh] min-h-[500px] overflow-hidden">
                <img
                    src={blog.thumbnail || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000'}
                    alt={blog.title}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-secondary/80 to-secondary"></div>

                <div className="absolute inset-0 flex items-end">
                    <div className="container mx-auto px-4 md:px-6 pb-20 space-y-8">
                        <Link href="/kien-thuc" className="inline-flex items-center gap-2 text-primary hover:text-white transition-colors font-bold text-xs uppercase tracking-[0.2em] mb-4">
                            <ArrowLeft size={16} />
                            Quay lại kiến thức
                        </Link>
                        <div className="max-w-4xl space-y-6">
                            <span className="px-5 py-2 bg-primary text-white rounded-full text-[10px] font-bold uppercase tracking-widest">
                                {(blog.categories as any)?.name || 'Sức khỏe'}
                            </span>
                            <h1 className="text-4xl md:text-7xl font-bold text-white leading-[1.1] tracking-tight">
                                {blog.title}
                            </h1>
                            <div className="flex flex-wrap items-center gap-8 text-gray-300 text-sm font-medium pt-4">
                                <div className="flex items-center gap-2">
                                    <Calendar size={18} className="text-primary" />
                                    <span>{new Date(blog.created_at).toLocaleDateString('vi-VN')}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Clock size={18} className="text-primary" />
                                    <span>8 phút đọc</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Article Content */}
            <article className="container mx-auto px-4 md:px-6 -mt-10 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    <div className="lg:col-span-8 bg-white rounded-[4rem] p-10 md:p-20 shadow-2xl border border-gray-50">
                        <div className="prose prose-lg max-w-none text-gray-600 leading-[1.8]
                            prose-headings:text-secondary prose-headings:font-bold
                            prose-p:mb-6 prose-a:text-primary prose-a:underline
                            prose-img:rounded-3xl prose-strong:text-secondary
                            [&_img]:inline-block [&_img]:align-bottom">
                            <p className="text-2xl font-bold text-secondary italic mb-12 leading-relaxed border-l-8 border-primary pl-8 py-2">
                                {blog.summary}
                            </p>

                            <div dangerouslySetInnerHTML={{ __html: blog.content }} />
                        </div>

                        <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-8">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center text-primary">
                                    <Tag size={20} />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Từ khóa</p>
                                    <p className="text-secondary font-bold">{(blog.categories as any)?.name || 'Sức khỏe'}, Dinh dưỡng, VITA-CARE</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Chia sẻ:</span>
                                {[Facebook, Twitter, LinkIcon].map((Icon, idx) => (
                                    <button key={idx} className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center hover:bg-primary hover:text-white transition-all shadow-sm">
                                        <Icon size={20} />
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Sidebar / Related */}
                    <aside className="lg:col-span-4 space-y-12">
                        <div className="bg-secondary rounded-[3rem] p-10 text-white space-y-8 sticky top-32">
                            <h4 className="text-2xl font-bold tracking-tight">Cần hỗ trợ chuyên môn?</h4>
                            <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                Đừng ngần ngại liên hệ với đội ngũ y dược sĩ của chúng tôi để được giải đáp mọi thắc mắc về sức khỏe của bạn.
                            </p>
                            <a
                                href={zaloLink}
                                className="block bg-primary text-white p-5 rounded-2xl font-bold text-center hover:shadow-[0_20px_40px_rgba(46,204,113,0.3)] transition-all"
                            >
                                Tư vấn Zalo ngay
                            </a>
                            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-primary">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Thời gian làm việc</p>
                                    <p className="text-sm font-bold text-white">8:00 - 22:00 Hàng ngày</p>
                                </div>
                            </div>
                        </div>
                    </aside>
                </div>
            </article>

            {/* More Insights */}
            <section className="container mx-auto px-4 md:px-6 mt-32">
                <div className="flex items-end justify-between mb-12">
                    <h2 className="text-4xl font-bold text-secondary tracking-tight">Kiến thức <span className="text-primary italic">liên quan</span></h2>
                    <Link href="/kien-thuc" className="text-primary font-bold flex items-center gap-2 hover:gap-4 transition-all uppercase text-xs tracking-widest">
                        Xem thêm
                        <ChevronRight size={16} />
                    </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Mockup for related items if needed */}
                    <div className="h-64 bg-accent/20 rounded-[3rem] border border-gray-50 animate-pulse"></div>
                    <div className="h-64 bg-accent/20 rounded-[3rem] border border-gray-50 animate-pulse"></div>
                    <div className="h-64 bg-accent/20 rounded-[3rem] border border-gray-50 animate-pulse"></div>
                </div>
            </section>
        </div>
    );
}
