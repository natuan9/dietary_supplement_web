import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import ProductDetailClient from '@/components/ProductDetailClient';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

type Props = {
    params: Promise<{ id: string }>;
};

export async function generateMetadata(
    { params }: Props
): Promise<Metadata> {
    const id = (await params).id;
    const { data: product } = await supabase.from('products').select('*, categories(name)').eq('id', id).single();
    if (!product) return { title: 'Sản phẩm không tồn tại | VITA-CARE' };
    return { title: `${product.name} | VITA-CARE` };
}

export default async function ProductDetailPage({ params }: Props) {
    const id = (await params).id;
    const { data: product } = await supabase.from('products').select('*, categories(name)').eq('id', id).single();
    if (!product) return <div className="p-40 text-center">Sản phẩm không tồn tại</div>;

    return (
        <div className="container mx-auto px-4 md:px-6 pt-8">
            <div className="flex items-center gap-2 text-[10px] uppercase font-bold text-gray-400 mb-8">
                <Link href="/">Trang chủ</Link> <ChevronRight size={10} /> <Link href="/san-pham">Sản phẩm</Link> <ChevronRight size={10} /> <span className="text-secondary">{product.name}</span>
            </div>
            <ProductDetailClient product={product} />
        </div>
    );
}
