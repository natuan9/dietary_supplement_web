'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import {
    MessageCircle,
    ShieldCheck,
    Truck,
    RefreshCw,
    ArrowLeft,
    Check,
    Info,
    FlaskConical,
    Activity,
    AlertCircle,
    Archive,
    History,
    Star,
    ClipboardList
} from 'lucide-react';
import Link from 'next/link';

export default function ProductDetailClient({ product }: { product: any }) {
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');
    const [activeImage, setActiveImage] = useState(product.image_url || 'https://via.placeholder.com/600');
    const images = product.images && product.images.length > 0 ? product.images : [product.image_url].filter(Boolean);

    useEffect(() => {
        const fetchZalo = async () => {
            const { data } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (data?.value) setZaloLink(data.value);
        };
        fetchZalo();
    }, []);

    return (
        <div className="pb-32 pt-8">
            <div className="container mx-auto px-4 md:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
                    {/* Product Image Section - Spans 7 columns for more emphasis */}
                    <div className="lg:col-span-7 space-y-8 sticky top-32">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8 }}
                            className="bg-white rounded-[3rem] p-4 md:p-8 aspect-[4/3] flex items-center justify-center relative overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-gray-100 group"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-accent/10 to-transparent opacity-50"></div>
                            <div className="absolute top-8 left-8 text-primary/20">
                                <Star size={48} fill="currentColor" />
                            </div>
                            <img
                                src={activeImage}
                                alt={product.name}
                                className="max-h-full max-w-full w-auto object-contain drop-shadow-[0_20px_60px_rgba(0,0,0,0.12)] group-hover:scale-[1.03] transition-transform duration-1000 ease-out z-10"
                            />
                        </motion.div>

                        {images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-4 px-2 scrollbar-none snap-x snap-mandatory">
                                {images.map((url: string, idx: number) => (
                                    <button
                                        key={idx}
                                        onClick={() => setActiveImage(url)}
                                        className={`w-28 h-28 rounded-3xl border-2 transition-all p-3 snap-start bg-white flex-shrink-0 shadow-sm ${activeImage === url
                                            ? 'border-primary shadow-xl shadow-primary/10 scale-105 z-10'
                                            : 'border-transparent hover:border-primary/20 hover:shadow-lg'
                                            }`}
                                    >
                                        <img src={url} alt={`Gallery ${idx}`} className="w-full h-full object-contain" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info Section - Spans 5 columns */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:col-span-5 space-y-12"
                    >
                        <div className="space-y-8">
                            <div className="flex items-center gap-4">
                                <span className="px-4 py-1.5 bg-primary/10 text-primary rounded-full text-[10px] font-black uppercase tracking-[0.2em] border border-primary/5">
                                    {(product.categories as any)?.name || 'Dược phẩm cao cấp'}
                                </span>
                                <div className="h-px flex-1 bg-gradient-to-r from-primary/20 to-transparent"></div>
                                <div className="flex gap-1 text-primary">
                                    {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <h1 className="text-4xl md:text-6xl font-black text-secondary leading-[1.05] tracking-tight">
                                    {product.name}
                                </h1>
                                <div className="flex items-center gap-6">
                                    <div className="flex flex-col">
                                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Giá Ưu Đãi</span>
                                        <span className="text-5xl font-black text-primary tracking-tight">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                        </span>
                                    </div>
                                    <div className="h-12 w-px bg-gray-100 hidden md:block"></div>
                                    <div className="flex flex-col opacity-40">
                                        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Giá Gốc</span>
                                        <span className="text-xl font-bold text-secondary line-through">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price * 1.2)}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {product.description && (
                            <div className="relative">
                                <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-primary/40 to-transparent rounded-full"></div>
                                <p className="text-gray-500 leading-relaxed text-xl font-medium italic pl-4">
                                    "{product.description}"
                                </p>
                            </div>
                        )}

                        <div className="grid grid-cols-2 gap-4">
                            {[
                                { icon: ShieldCheck, title: 'Bảo hành 100%', detail: 'Cam kết chính hãng', color: 'bg-green-50 text-green-600' },
                                { icon: Truck, title: 'Giao hỏa tốc', detail: 'Miễn phí toàn quốc', color: 'bg-blue-50 text-blue-600' },
                                { icon: RefreshCw, title: 'Đổi trả 7 ngày', detail: 'Hỗ trợ tận tâm', color: 'bg-orange-50 text-orange-600' },
                                { icon: Star, title: 'Chuẩn GACP', detail: 'Dược liệu sạch', color: 'bg-yellow-50 text-yellow-600' }
                            ].map((item, idx) => (
                                <div key={idx} className="p-4 rounded-3xl bg-white border border-gray-50 hover:border-primary/20 hover:shadow-xl hover:shadow-primary/5 transition-all group">
                                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 transition-colors ${item.color}`}>
                                        <item.icon size={24} />
                                    </div>
                                    <p className="text-[13px] font-black text-secondary leading-none mb-1">{item.title}</p>
                                    <p className="text-[11px] text-gray-400 font-medium leading-none">{item.detail}</p>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-6 pt-4">
                            <a
                                href={zaloLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-full bg-secondary text-white py-6 rounded-3xl font-black text-xl flex items-center justify-center gap-4 hover:bg-primary shadow-[0_20px_40px_-10px_rgba(43,58,85,0.3)] hover:shadow-[0_20px_40px_-5px_rgba(46,204,113,0.4)] transition-all hover:translate-y-[-2px] active:translate-y-[1px]"
                            >
                                <MessageCircle size={28} />
                                Đặt Hàng & Tư Vấn Qua Zalo
                            </a>
                            <div className="flex items-center justify-center gap-10">
                                <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                    <Check size={16} className="text-primary" />
                                    Chuẩn Dược Lâm Sàng
                                </div>
                                <div className="flex items-center gap-2 text-[10px] font-black text-gray-400 uppercase tracking-[0.2em]">
                                    <Check size={16} className="text-primary" />
                                    An Toàn Tuyệt Đối
                                </div>
                            </div>
                        </div>

                        {/* Specifications Card */}
                        <div className="p-10 rounded-[3rem] bg-gradient-to-br from-secondary to-secondary/90 text-white space-y-8 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 blur-[60px] rounded-full"></div>
                            <h3 className="text-xl font-black flex items-center gap-3 relative z-10">
                                <span className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white">
                                    <ClipboardList size={18} />
                                </span>
                                Chi Tiết Sản Phẩm
                            </h3>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-6 relative z-10">
                                {[
                                    { label: 'Dạng bào chế', value: product.dosage_form, icon: FlaskConical },
                                    { label: 'Quy cách', value: product.specifications, icon: Archive },
                                    { label: 'Nhà sản xuất', value: product.manufacturer, icon: ShieldCheck },
                                    { label: 'Nước sản xuất', value: product.country_of_origin, icon: Truck },
                                    { label: 'Hạn sử dụng', value: product.expiry_date, icon: History },
                                ].filter(f => f.value).map((field, idx) => (
                                    <div key={idx} className="flex flex-col gap-1 pr-4 border-r border-white/5 last:border-0 md:even:border-0">
                                        <span className="text-white/40 font-black uppercase text-[9px] tracking-[0.2em] flex items-center gap-2">
                                            {field.label}
                                        </span>
                                        <span className="text-white font-bold text-sm tracking-tight">{field.value}</span>
                                    </div>
                                ))}
                            </div>

                            {product.ingredients && (
                                <div className="p-6 rounded-2xl bg-white/5 border border-white/5 space-y-2 relative z-10 backdrop-blur-sm">
                                    <h5 className="font-black text-primary text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <Info size={14} />
                                        Thành phần chủ lực
                                    </h5>
                                    <p className="text-gray-300 text-sm leading-relaxed font-medium italic">
                                        {product.ingredients}
                                    </p>
                                </div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Detailed Sections Stack */}
                <div className="mt-40 space-y-24">
                    <div className="max-w-4xl mx-auto">
                        <div className="flex flex-col items-center text-center mb-20 space-y-4">
                            <div className="w-20 h-1 bg-primary rounded-full mb-2"></div>
                            <h2 className="text-5xl font-black text-secondary tracking-tight">Khám Phá <span className="text-primary italic">Chi Tiết</span></h2>
                            <p className="text-gray-400 font-medium max-w-xl">Mọi thông tin bạn cần biết để sử dụng sản phẩm một cách hiệu quả và an toàn nhất.</p>
                        </div>

                        <div className="grid grid-cols-1 gap-12">
                            {[
                                { id: 'detailed_description', label: 'Thông tin bổ sung', icon: Info, bg: 'bg-white' },
                                { id: 'composition', label: 'Bảng thành phần đầy đủ', icon: FlaskConical, bg: 'bg-accent/10' },
                                { id: 'uses', label: 'Công dụng vượt trội', icon: Activity, bg: 'bg-white' },
                                { id: 'usage', label: 'Hướng dẫn liệu trình', icon: ClipboardList, bg: 'bg-white' },
                                { id: 'side_effects', label: 'Lưu ý an toàn', icon: AlertCircle, bg: 'bg-white' },
                                { id: 'notes', label: 'Chống chỉ định', icon: AlertCircle, bg: 'bg-red-50/30' },
                                { id: 'storage', label: 'Quy cách bảo quản', icon: Archive, bg: 'bg-white' },
                            ].filter(section => product[section.id]).map((section, idx) => (
                                <motion.section
                                    key={section.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    className={`rounded-[3.5rem] p-10 md:p-16 border border-gray-100/50 shadow-sm relative overflow-hidden ${section.bg}`}
                                >
                                    <div className="flex flex-col md:flex-row gap-8 md:gap-16">
                                        <div className="md:w-1/4">
                                            <div className="p-6 rounded-3xl bg-white shadow-xl shadow-secondary/5 border border-gray-50 inline-flex items-center justify-center text-primary mb-6">
                                                <section.icon size={40} />
                                            </div>
                                            <h3 className="text-2xl font-black text-secondary leading-tight tracking-tight">{section.label}</h3>
                                            <div className="text-[10px] font-black text-primary uppercase tracking-[0.3em] mt-4 opacity-50">VITA-CARE Protocol</div>
                                        </div>
                                        <div className="md:w-3/4">
                                            <div
                                                className="prose prose-lg max-w-none text-gray-500 leading-[1.8] 
                                                prose-headings:text-secondary prose-headings:font-black
                                                prose-p:mb-6 prose-strong:text-secondary prose-strong:font-black
                                                prose-img:rounded-[2.5rem] prose-img:shadow-2xl
                                                prose-ul:list-disc prose-ul:pl-6"
                                                dangerouslySetInnerHTML={{ __html: product[section.id] }}
                                            />
                                        </div>
                                    </div>
                                    {idx % 2 === 0 && (
                                        <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
                                    )}
                                </motion.section>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
