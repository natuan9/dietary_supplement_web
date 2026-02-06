import { Metadata } from 'next';
import { supabase } from '@/lib/supabase';
import BlogDetailClient from '@/components/BlogDetailClient';
import Link from 'next/link';

type Props = {
    params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const slug = (await params).slug;
    const { data: blog } = await supabase.from('blogs').select('*, categories(name)').eq('slug', slug).single();
    if (!blog) return { title: 'Bài viết không tồn tại | VITA-CARE' };
    return { title: `${blog.title} | VITA-CARE Blog` };
}

export default async function BlogDetailPage({ params }: Props) {
    const slug = (await params).slug;
    const { data: blog } = await supabase.from('blogs').select('*, categories(name)').eq('slug', slug).single();
    if (!blog) return <div className="p-40 text-center">Bài viết không tồn tại</div>;
    return <BlogDetailClient blog={blog} />;
}
