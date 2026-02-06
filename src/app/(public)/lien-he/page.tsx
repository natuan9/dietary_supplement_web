'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { Mail, MapPin, MessageCircle, Clock, ChevronRight, Send } from 'lucide-react';

export default function ContactPage() {
    const [zaloLink, setZaloLink] = useState('https://zalo.me/');

    useEffect(() => {
        const fetchSettings = async () => {
            const { data } = await supabase.from('settings').select('value').eq('key', 'global_zalo_link').single();
            if (data?.value) setZaloLink(data.value);
        };
        fetchSettings();
    }, []);

    return (
        <div className="pb-32">
            {/* Header */}
            <section className="bg-accent/30 py-24 mb-20 text-center">
                <div className="container mx-auto px-4 md:px-6 space-y-6">
                    <h1 className="text-5xl md:text-7xl font-bold text-secondary tracking-tight">Liên hệ</h1>
                    <p className="text-gray-400 max-w-2xl mx-auto font-medium text-lg">
                        Chúng tôi luôn ở đây để lắng nghe và hỗ trợ hành trình sức khỏe của bạn. Hãy kết nối với VITA-CARE qua bất kỳ kênh nào dưới đây.
                    </p>
                </div>
            </section>

            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
                    {/* Contact Details */}
                    <div className="space-y-16">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-bold text-secondary tracking-tight">Thông tin hỗ trợ</h2>
                            <p className="text-gray-400 font-medium">VITA-CARE cam kết phản hồi mọi thắc mắc trong vòng 1-2 giờ làm việc.</p>
                        </div>

                        <div className="flex justify-center">
                            <a
                                href={zaloLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="space-y-6 p-10 bg-primary/5 rounded-[3rem] border border-primary/10 flex flex-col items-center text-center hover:scale-[1.02] transition-all group"
                            >
                                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-all">
                                    <MessageCircle size={32} />
                                </div>
                                <div className="space-y-2 text-primary font-bold">
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest leading-none">Zalo OA</p>
                                    <p className="text-2xl">Chat Zalo Ngay</p>
                                </div>
                            </a>
                        </div>

                        <div className="space-y-10 pt-6">
                            <div className="flex items-center gap-8 group">
                                <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shrink-0 shadow-sm">
                                    <Mail size={28} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-secondary">Email hỗ trợ</h4>
                                    <p className="text-gray-500 font-medium">support@vitacare.com</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-8 group">
                                <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shrink-0 shadow-sm">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-secondary">Văn phòng chính</h4>
                                    <p className="text-gray-500 font-medium">Toà nhà VITA-CARE, Quận 1, TP. Hồ Chí Minh</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-8 group">
                                <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-white transition-all shrink-0 shadow-sm">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-secondary">Giờ làm việc</h4>
                                    <p className="text-gray-500 font-medium">Thứ 2 - Thứ 7: 08:00 - 18:00</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl shadow-primary/5 border border-gray-50 space-y-12">
                        <div className="space-y-4">
                            <h3 className="text-3xl font-bold text-secondary tracking-tight">Gửi lời nhắn</h3>
                            <p className="text-gray-400 text-sm font-medium">Để lại thông tin, chúng tôi sẽ gọi lại tư vấn cho bạn.</p>
                        </div>
                        <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-secondary uppercase tracking-widest pl-2">Họ và tên</label>
                                    <input type="text" placeholder="Nguyễn Văn A" className="w-full bg-accent/30 border border-transparent rounded-[2rem] px-8 py-5 focus:outline-none focus:bg-white focus:border-primary transition-all font-medium" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-xs font-bold text-secondary uppercase tracking-widest pl-2">Số điện thoại</label>
                                    <input type="tel" placeholder="090..." className="w-full bg-accent/30 border border-transparent rounded-[2rem] px-8 py-5 focus:outline-none focus:bg-white focus:border-primary transition-all font-medium" />
                                </div>
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-secondary uppercase tracking-widest pl-2">Chủ đề quan tâm</label>
                                <select className="w-full bg-accent/30 border border-transparent rounded-[2rem] px-8 py-5 focus:outline-none focus:bg-white focus:border-primary transition-all font-medium appearance-none">
                                    <option>Tư vấn sản phẩm</option>
                                    <option>Hỗ trợ đơn hàng</option>
                                    <option>Hợp tác kinh doanh</option>
                                    <option>Khác</option>
                                </select>
                            </div>
                            <div className="space-y-3">
                                <label className="text-xs font-bold text-secondary uppercase tracking-widest pl-2">Nội dung</label>
                                <textarea rows={4} placeholder="Hãy cho chúng tôi biết nhu cầu của bạn..." className="w-full bg-accent/30 border border-transparent rounded-[3rem] px-8 py-6 focus:outline-none focus:bg-white focus:border-primary transition-all font-medium" />
                            </div>
                            <button type="submit" className="w-full bg-primary text-white p-6 rounded-[2rem] font-bold text-xl flex items-center justify-center gap-4 hover:shadow-2xl hover:translate-y-[-4px] transition-all">
                                <Send size={24} />
                                Gửi thông tin ngay
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Map Placeholder */}
            <section className="container mx-auto px-4 md:px-6 mt-32">
                <div className="h-[500px] bg-accent/50 rounded-[4rem] relative overflow-hidden flex items-center justify-center text-gray-300 font-bold uppercase tracking-[0.4em] border border-gray-50">
                    Google Maps Placeholder
                </div>
            </section>
        </div>
    );
}
