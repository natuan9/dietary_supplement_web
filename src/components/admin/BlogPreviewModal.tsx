'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, Clock, Tag, Share2, Facebook, Twitter, Link as LinkIcon, ArrowLeft, ChevronRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

interface BlogPreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    data: {
        title: string;
        content: string;
        thumbnail: string;
        summary: string;
        category_id: string;
    };
    categories: any[];
}

export default function BlogPreviewModal({ isOpen, onClose, data, categories }: BlogPreviewModalProps) {
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');
    const categoryName = categories.find(c => c.id === data.category_id)?.name || 'Sức khỏe';

    useEffect(() => {
        const fetchZalo = async () => {
            const { data } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (data?.value) setZaloLink(data.value);
        };
        fetchZalo();
    }, []);

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 md:p-8"
                onClick={onClose}
            >
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    className="bg-white w-full h-full max-w-7xl rounded-[2rem] overflow-hidden shadow-2xl relative flex flex-col"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-border-custom bg-white sticky top-0 z-50">
                        <div className="flex items-center gap-3">
                            <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold uppercase tracking-widest">
                                Chế độ Xem trước
                            </span>
                            <span className="text-gray-400 text-sm font-medium">Nội dung hiển thị thực tế</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-gray-100 rounded-full transition-colors text-secondary"
                        >
                            <X size={24} />
                        </button>
                    </div>

                    {/* Preview Content (Scrollable) */}
                    <div className="flex-1 overflow-y-auto bg-gray-50 pb-20">
                        {/* Hero Section */}
                        <section className="relative h-[50vh] min-h-[400px] overflow-hidden">
                            <img
                                src={data.thumbnail || 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000'}
                                alt={data.title}
                                className="absolute inset-0 w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-secondary/40 via-secondary/80 to-secondary"></div>

                            <div className="absolute inset-0 flex items-end">
                                <div className="container mx-auto px-4 md:px-6 pb-12 space-y-6">
                                    <div className="inline-flex items-center gap-2 text-white/80 font-bold text-xs uppercase tracking-[0.2em] mb-2 pointer-events-none">
                                        <ArrowLeft size={16} />
                                        Quay lại kiến thức
                                    </div>
                                    <div className="max-w-4xl space-y-4">
                                        <span className="px-5 py-2 bg-primary text-white rounded-full text-[10px] font-bold uppercase tracking-widest">
                                            {categoryName}
                                        </span>
                                        <h1 className="text-3xl md:text-5xl font-bold text-white leading-[1.1] tracking-tight">
                                            {data.title || 'Tiêu đề bài viết'}
                                        </h1>
                                        <div className="flex flex-wrap items-center gap-8 text-gray-300 text-sm font-medium pt-2">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={18} className="text-primary" />
                                                <span>{new Date().toLocaleDateString('vi-VN')}</span>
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
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                                <div className="lg:col-span-8 bg-white rounded-[3rem] p-8 md:p-12 shadow-xl border border-gray-100">
                                    <div className="prose prose-lg max-w-none text-gray-600 leading-[1.8]
                                        prose-headings:text-secondary prose-headings:font-bold
                                        prose-p:mb-6 prose-a:text-primary prose-a:underline
                                        prose-img:rounded-3xl prose-strong:text-secondary
                                        [&_img]:inline-block [&_img]:align-bottom">
                                        {data.summary && (
                                            <p className="text-xl font-bold text-secondary italic mb-10 leading-relaxed border-l-8 border-primary pl-6 py-2">
                                                {data.summary}
                                            </p>
                                        )}

                                        <div dangerouslySetInnerHTML={{ __html: data.content || '<p>Nội dung bài viết sẽ hiển thị ở đây...</p>' }} />
                                    </div>

                                    {/* Mock Footer */}
                                    <div className="mt-16 pt-8 border-t border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6 opacity-50 pointer-events-none">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center text-primary">
                                                <Tag size={16} />
                                            </div>
                                            <div className="space-y-0.5">
                                                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Từ khóa</p>
                                                <p className="text-secondary text-sm font-bold">{categoryName}, Dinh dưỡng, VITA-CARE</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-gray-300 uppercase tracking-widest">Chia sẻ:</span>
                                            {[Facebook, Twitter, LinkIcon].map((Icon, idx) => (
                                                <div key={idx} className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center">
                                                    <Icon size={16} />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Sidebar */}
                                <aside className="lg:col-span-4 space-y-8">
                                    <div className="bg-secondary rounded-[2.5rem] p-8 text-white space-y-6 sticky top-8">
                                        <h4 className="text-xl font-bold tracking-tight">Cần hỗ trợ chuyên môn?</h4>
                                        <p className="text-gray-400 text-sm leading-relaxed font-medium">
                                            Đừng ngần ngại liên hệ với đội ngũ y dược sĩ của chúng tôi để được giải đáp mọi thắc mắc về sức khỏe của bạn.
                                        </p>
                                        <div className="block bg-primary text-white p-4 rounded-xl font-bold text-center pointer-events-none">
                                            Tư vấn Zalo ngay
                                        </div>
                                        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
                                            <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center text-primary">
                                                <Clock size={18} />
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
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
