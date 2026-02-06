'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ChevronRight,
    Phone,
    Zap,
    ShieldCheck,
    Star,
    Plus
} from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
    const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
    const [latestBlogs, setLatestBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            const { data: products } = await supabase.from('products').select('*, categories(name)').eq('is_active', true).limit(4);
            const { data: blogs } = await supabase.from('blogs').select('*, categories(name)').eq('is_active', true).order('created_at', { ascending: false }).limit(3);

            if (products) setFeaturedProducts(products);
            if (blogs) setLatestBlogs(blogs);
            setLoading(false);
        };

        fetchData();
    }, []);

    return (
        <div className="bg-[#f6f8f7] selection:bg-primary selection:text-white">
            {/* Hero Section */}
            <section className="px-4 md:px-20 lg:px-40 py-20 flex justify-center">
                <div className="max-w-[1280px] w-full">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex flex-col gap-8 order-2 lg:order-1 text-left"
                        >
                            <div className="flex flex-col gap-4">
                                <span className="text-primary font-bold tracking-widest uppercase text-sm">Chất Lượng Dược Phẩm Cao Cấp</span>
                                <h1 className="text-secondary text-4xl md:text-6xl font-black leading-tight tracking-tight">
                                    Giải Pháp Sức Khỏe Toàn Diện Từ Thiên Nhiên
                                </h1>
                                <p className="text-gray-600 text-lg leading-relaxed max-w-xl">
                                    Khám phá dòng thực phẩm chức năng cao cấp chuẩn dược phẩm, được nghiên cứu lâm sàng để giúp bạn duy trì lối sống lành mạnh và tràn đầy năng lượng mỗi ngày.
                                </p>
                            </div>
                            <div className="flex gap-4">
                                <Link href="/san-pham" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 bg-primary text-white text-lg font-bold shadow-lg shadow-primary/20 hover:translate-y-[-2px] transition-all">
                                    Mua Ngay
                                </Link>
                                <Link href="/gioi-thieu" className="flex min-w-[160px] cursor-pointer items-center justify-center rounded-xl h-14 px-8 border-2 border-secondary text-secondary text-lg font-bold hover:bg-secondary hover:text-white transition-all">
                                    Tìm Hiểu Thêm
                                </Link>
                            </div>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 1 }}
                            className="order-1 lg:order-2"
                        >
                            <div className="relative">
                                <div className="absolute -inset-4 bg-primary/10 rounded-full blur-3xl"></div>
                                <div
                                    className="relative w-full aspect-square bg-cover bg-center rounded-3xl shadow-2xl overflow-hidden border-8 border-white"
                                    style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuCJUoXLQW_K0UNmSlzoGrFUIuvkcWV9kGim4eQui2srX6mU55F0c5JOJXpnfzFKdXcU6Bg8YjC3yVusU8vRdIhdLkgcNGaAVCuOBAbBxjdP3ATgsMj4lNM44UFznkWE4bc-kI3U7XueV0myntcaqfuOzzfwMJnNgNRTmtZkDw0BSuxNdcifWLO3_PpitRK9ifgGf09EtBGYSeOojO9bRxqh6pshjb_KBrgwcg9Z3977hL4B5DCR89gk__iclySXNHI1gcoRKgjtLVM")' }}
                                >
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="px-4 md:px-20 lg:px-40 py-16 bg-white">
                <div className="max-w-[1280px] mx-auto">
                    <div className="flex items-center justify-between mb-10">
                        <h2 className="text-secondary text-3xl font-bold tracking-tight">Danh Mục Nổi Bật</h2>
                        <Link href="/san-pham" className="text-primary font-bold flex items-center gap-1 hover:gap-2 transition-all">
                            Xem tất cả <ArrowRight size={20} />
                        </Link>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <CategoryCard
                            title="Vitamins & Khoáng Chất"
                            desc="Hỗ trợ sức khỏe nền tảng hàng ngày"
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuAoM-MPfMukX5s4Vofn2Q72-z4BhUf1vW_pCqaLZMxP7kIoJAKELyI7rDRWgX012PIuy9myUZCyCgpyv7uyBGvGIbq0UXc2_VDrAbyP7ukEU3C3juUx1CI9QXy_Eg0rZflCHwAhDxQyANouoUyBu7fOu3CeAqD4y7xZtq_2atGuJPRCyq4m0HxU_7FFURn9YwYJqwU3OyMPWWAVZ5RN9IqSvFr8n_TW0Ot0s_8JWUV2Mm2K-ne_Tq-I3cfqyZxIf8VEhpveLoMBJN4"
                            href="/san-pham?cat=vitamins-khoang-chat"
                        />
                        <CategoryCard
                            title="Hỗ Trợ Giảm Cân"
                            desc="Giải pháp cân nặng an toàn từ thảo dược"
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuB_4Cn-81fGJKid57uSRyM-CYKYFmM9V5TkiJuEBZMANRbNR43dfghLxPTvtx3dTv01yWAlrDA9OnX2ESjueWCbqWyxNVQZZtNQ-48coCwkHFV4TjQhb95fNJwTp41kTAZXKjI2WlCYhaULyNLXn1suN3PVg9W14sDTpqbW7gT-GZeu8QxBn-ujeClTMmyj8-_bVURPCkCSqoZtQZVWNlplaa_Fap7GGm-Tl_0hd_a29P9f6Io6_8IqhJ4LA3_xIILj06lokPNJMdI"
                            href="/san-pham?cat=ho-tro-giam-can"
                        />
                        <CategoryCard
                            title="Tăng Cường Miễn Dịch"
                            desc="Lớp giáp bảo vệ cơ thể từ bên trong"
                            img="https://lh3.googleusercontent.com/aida-public/AB6AXuCm1ZQVLtB8P0qM_M-x9I_Gcum0yJlRDZKNoZWIKNQ6sEcvamQwra7mZFx_wRkcnw6WbUCUPXRtMdHE_WKcXxZNpLaEvNMIMeU7H_i3e2YtXQHm2oQwgvCKvXm1HTsJvRQGeVObjaE9L13xnt3gp_BR1tDfTxaBhEhi9KYh08S63IX-aDscWRHlcC3yDZz5t17ri3ajGPuJ3SGKdVevNB-GmylvUNP84ONWXIhT4GpD6CZ5gqsyHupojrK75Am4mDLo_GS7AiwhNWs"
                            href="/san-pham?cat=tang-cuong-mien-dich"
                        />
                    </div>
                </div>
            </section>

            {/* Best Sellers */}
            <section className="px-4 md:px-20 lg:px-40 py-24">
                <div className="max-w-[1280px] mx-auto">
                    <h2 className="text-secondary text-3xl font-bold tracking-tight mb-12 text-center">Sản Phẩm Bán Chạy</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {loading ? (
                            Array(4).fill(0).map((_, i) => (
                                <div key={i} className="animate-pulse flex flex-col gap-4">
                                    <div className="aspect-square bg-gray-200 rounded-2xl"></div>
                                    <div className="h-4 bg-gray-200 rounded w-2/3"></div>
                                    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
                                </div>
                            ))
                        ) : (
                            featuredProducts.map((product) => (
                                <Link href={`/san-pham/${product.id}`} key={product.id} className="flex flex-col gap-4 group">
                                    <div className="aspect-square w-full bg-white rounded-2xl p-6 relative overflow-hidden flex items-center justify-center border border-gray-100 shadow-sm">
                                        <img
                                            alt={product.name}
                                            className="max-h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                            src={product.image_url || 'https://via.placeholder.com/400'}
                                        />
                                        <div className="absolute top-3 left-3 bg-primary text-white text-[10px] font-bold px-2.5 py-1 rounded-lg uppercase tracking-wider">HOT</div>
                                        <button className="absolute bottom-4 right-4 w-12 h-12 rounded-2xl bg-secondary text-white opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 flex items-center justify-center shadow-xl">
                                            <Plus size={24} />
                                        </button>
                                    </div>
                                    <div>
                                        <h3 className="text-secondary font-bold text-base leading-tight group-hover:text-primary transition-colors">{product.name}</h3>
                                        <p className="text-gray-400 text-xs mt-1">{(product.categories as any)?.name || 'Thực phẩm chức năng'}</p>
                                        <p className="text-primary font-black text-lg mt-2">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                        </p>
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Commitments */}
            <section className="bg-secondary p-8 md:p-12 lg:p-24 overflow-hidden relative">
                <div className="container mx-auto">
                    <div className="max-w-4xl space-y-20">
                        <h2 className="text-4xl md:text-5xl font-black !text-white tracking-tight leading-tight">
                            Giá trị cốt lõi kiến tạo <br />
                            <span className="text-primary italic font-serif">sự khác biệt</span>
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-white">
                            <div className="space-y-4">
                                <Zap className="text-primary" size={36} />
                                <h4 className="text-xl font-bold !text-white">Nghiên Cứu Lâm Sàng</h4>
                                <p className="text-gray-300 text-sm leading-relaxed">Sản phẩm được chứng minh hiệu quả qua các kiểm nghiệm khắt khe.</p>
                            </div>
                            <div className="space-y-4">
                                <ShieldCheck className="text-primary" size={36} />
                                <h4 className="text-xl font-bold !text-white">Chuẩn Dược Phẩm</h4>
                                <p className="text-gray-300 text-sm leading-relaxed">Quy trình sản xuất đạt chuẩn GACP - WHO quốc tế.</p>
                            </div>
                            <div className="space-y-4">
                                <Star className="text-primary" size={36} />
                                <h4 className="text-xl font-bold !text-white">Dược Sĩ Tư Vấn</h4>
                                <p className="text-gray-300 text-sm leading-relaxed">Đội ngũ chuyên gia hỗ trợ liệu trình cá nhân hóa 1-1.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Blog Section */}
            <section className="px-4 md:px-20 lg:px-40 py-24 bg-gray-50">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-secondary text-4xl font-black tracking-tight">Kiến Thức Sức Khỏe</h2>
                        <p className="text-gray-500 max-w-2xl mx-auto font-medium">Cập nhật những thông tin mới nhất về dinh dưỡng và lối sống lành mạnh.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                        {latestBlogs.map((blog) => (
                            <article key={blog.id} className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all group">
                                <Link href={`/kien-thuc/${blog.slug}`} className="block h-60 bg-cover bg-center overflow-hidden" style={{ backgroundImage: `url(${blog.thumbnail || 'https://via.placeholder.com/800x600'})` }}>
                                    <div className="w-full h-full bg-secondary/0 group-hover:bg-secondary/20 transition-colors duration-500"></div>
                                </Link>
                                <div className="p-8">
                                    <span className="text-xs font-black text-primary uppercase mb-3 block tracking-widest">{(blog.categories as any)?.name || 'Sức Khỏe'}</span>
                                    <h3 className="text-secondary font-bold text-xl mb-4 leading-tight group-hover:text-primary transition-colors line-clamp-2">{blog.title}</h3>
                                    <Link href={`/kien-thuc/${blog.slug}`} className="text-secondary font-black text-sm flex items-center gap-1 group/btn">
                                        Đọc tiếp <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

function CategoryCard({ title, desc, img, href }: { title: string, desc: string, img: string, href: string }) {
    return (
        <Link href={href} className="group relative overflow-hidden rounded-3xl aspect-[4/5] cursor-pointer shadow-xl block">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10 transition-opacity group-hover:from-black/90"></div>
            <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-110"
                style={{ backgroundImage: `url("${img}")` }}
            ></div>
            <div className="absolute bottom-0 p-8 z-20 w-full space-y-2">
                <h3 className="text-white text-2xl font-black drop-shadow-md">{title}</h3>
                <p className="text-gray-200 text-sm font-medium drop-shadow-sm">{desc}</p>
                <div className="pt-4">
                    <span className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white text-secondary shadow-xl group-hover:bg-primary group-hover:text-white transition-all">
                        <ChevronRight size={24} />
                    </span>
                </div>
            </div>
        </Link>
    );
}
