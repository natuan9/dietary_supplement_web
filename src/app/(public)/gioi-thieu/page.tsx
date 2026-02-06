'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Heart, Zap, Star, Users, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function AboutPage() {
    return (
        <div className="pb-32">
            {/* Hero Header */}
            <section className="bg-accent/30 py-24 md:py-32 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-10"></div>
                <div className="container mx-auto px-4 md:px-6 relative z-10">
                    <div className="max-w-3xl space-y-8">
                        <h1 className="text-5xl md:text-7xl font-bold text-secondary leading-tight tracking-tight">
                            Kiến tạo tương lai <br />
                            <span className="text-primary italic">sức khỏe bền vững</span>
                        </h1>
                        <p className="text-xl text-gray-500 font-medium leading-relaxed">
                            VITA-CARE không chỉ là thương hiệu thực phẩm chức năng. Chúng tôi là người bạn đồng hành tin cậy, ứng dụng khoa học hiện đại để chăm sóc sức khỏe của mỗi người Việt.
                        </p>
                    </div>
                </div>
            </section>

            {/* Vision & Mission */}
            <section className="py-32">
                <div className="container mx-auto px-4 md:px-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center">
                        <div className="space-y-12">
                            <div className="space-y-4">
                                <h2 className="text-4xl font-bold text-secondary tracking-tight">Tầm nhìn & Sứ mệnh</h2>
                                <p className="text-gray-400 font-medium leading-relaxed">
                                    Từ những ngày đầu nhen nhóm ý tưởng, VITA-CARE luôn theo đuổi một giá trị duy nhất: Sức khỏe thật, giá trị thật.
                                </p>
                            </div>

                            <div className="space-y-8">
                                <div className="flex gap-8 group">
                                    <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                                        <Zap size={32} />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-2xl font-bold text-secondary">Tầm nhìn 2030</h4>
                                        <p className="text-gray-500 leading-relaxed font-medium">Trở thành thương hiệu dẫn đầu trong việc nghiên cứu và phát triển các sản phẩm chăm sóc sức khỏe chủ động tại Việt Nam.</p>
                                    </div>
                                </div>
                                <div className="flex gap-8 group">
                                    <div className="w-16 h-16 bg-accent rounded-3xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all shrink-0">
                                        <Heart size={32} />
                                    </div>
                                    <div className="space-y-2">
                                        <h4 className="text-2xl font-bold text-secondary">Sứ mệnh</h4>
                                        <p className="text-gray-500 leading-relaxed font-medium">Cung cấp các sản phẩm thực phẩm chức năng chuẩn dược phẩm với giá thành hợp lý, giúp hàng triệu người Việt nâng cao chất lượng cuộc sống.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-10 bg-primary/10 rounded-full blur-[100px] opacity-50"></div>
                            <img
                                src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1000"
                                className="relative z-10 rounded-[4rem] shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                                alt="Vision"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Values / Standards */}
            <section className="bg-secondary py-32 overflow-hidden relative">
                <div className="container mx-auto px-4 md:px-6 divide-y divide-white/5">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-16 pb-20">
                        {[
                            { icon: ShieldCheck, title: 'Chuẩn GACP-WHO', detail: 'Toàn bộ quy trình nuôi trồng và thu hái dược liệu tuân thủ nghiêm ngặt chuẩn quốc tế.' },
                            { icon: Award, title: 'Kiểm định độc lập', detail: 'Mọi lô hàng đều được kiểm nghiệm dư lượng kim loại nặng và vi sinh trước khi đóng gói.' },
                            { icon: Users, title: 'Tư vấn 1-1', detail: 'Không bán hàng rập khuôn. Mỗi khách hàng là một phác đồ dinh dưỡng riêng biệt.' }
                        ].map((val, idx) => (
                            <div key={idx} className="space-y-8">
                                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-primary">
                                    <val.icon size={32} />
                                </div>
                                <h4 className="text-2xl font-bold text-white">{val.title}</h4>
                                <p className="text-gray-400 leading-relaxed font-medium">{val.detail}</p>
                            </div>
                        ))}
                    </div>

                    <div className="pt-20 text-center space-y-12">
                        <h2 className="text-4xl font-bold text-white tracking-tight leading-tight">Chứng nhận quốc tế</h2>
                        <div className="flex flex-wrap justify-center gap-12 opacity-30 invert hover:opacity-100 transition-opacity">
                            <div className="h-12 w-40 bg-white/10 rounded-full"></div>
                            <div className="h-12 w-40 bg-white/10 rounded-full"></div>
                            <div className="h-12 w-40 bg-white/10 rounded-full"></div>
                            <div className="h-12 w-40 bg-white/10 rounded-full"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="container mx-auto px-4 md:px-6 pt-32">
                <div className="bg-primary p-16 md:p-32 rounded-[4rem] text-center space-y-8 group relative overflow-hidden">
                    <h2 className="text-4xl md:text-5xl font-bold text-white">Sẵn sàng để thay đổi?</h2>
                    <p className="text-white/80 text-lg max-w-xl mx-auto">Hãy để chuyên gia của chúng tôi giúp bạn xây dựng lộ trình sức khỏe cá nhân hóa ngay hôm nay.</p>
                    <Link
                        href="/san-pham"
                        className="inline-flex bg-white text-secondary px-12 py-6 rounded-3xl font-bold text-xl hover:shadow-2xl hover:translate-y-[-4px] transition-all"
                    >
                        Xem các sản phẩm
                    </Link>
                </div>
            </section>
        </div>
    );
}
