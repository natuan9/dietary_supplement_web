'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Edit, Trash2, Loader2, FileText, Calendar, User } from 'lucide-react';
import Link from 'next/link';

export default function BlogsAdminPage() {
    const [blogs, setBlogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchBlogs = async () => {
        setLoading(true);
        const { data } = await supabase
            .from('blogs')
            .select('*, categories(name)')
            .order('created_at', { ascending: false });

        if (data) setBlogs(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchBlogs();
    }, []);

    const deleteBlog = async (id: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa bài viết này?')) return;

        const { error } = await supabase
            .from('blogs')
            .delete()
            .eq('id', id);

        if (!error) {
            setBlogs(blogs.filter(b => b.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-secondary">Quản lý Bài viết</h1>
                    <p className="text-gray-500 text-sm">Chia sẻ kiến thức sức khỏe đến khách hàng</p>
                </div>
                <Link
                    href="/admin/blogs/new"
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                    <Plus size={20} />
                    <span>Viết bài mới</span>
                </Link>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-secondary/5 overflow-hidden text-secondary">
                {loading ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="animate-spin mb-4" size={48} />
                        <p className="font-bold uppercase tracking-widest text-xs">Đang tải kiến thức...</p>
                    </div>
                ) : blogs.length === 0 ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <FileText size={64} className="mb-6 opacity-10" />
                        <p className="text-xl font-bold text-secondary">Chưa có bài viết</p>
                        <p className="text-sm">Hãy bắt đầu chia sẻ kiến thức ngay!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Bài viết</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Danh mục</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Ngày đăng</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Trạng thái</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400 text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {blogs.map((blog) => (
                                    <tr key={blog.id} className="hover:bg-accent/20 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-6">
                                                <div className="w-24 h-16 rounded-2xl overflow-hidden bg-accent/30 border border-gray-100 shrink-0">
                                                    {blog.thumbnail ? (
                                                        <img src={blog.thumbnail} alt={blog.title} className="w-full h-full object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <FileText size={20} className="text-gray-200" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-1 max-w-sm">
                                                    <p className="font-bold text-secondary group-hover:text-primary transition-colors line-clamp-1" title={blog.title}>{blog.title}</p>
                                                    <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest truncate">/{blog.slug}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-accent text-secondary text-[10px] font-bold rounded-lg uppercase tracking-widest">
                                                {(blog.categories as any)?.name || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-gray-500 font-medium">
                                            <div className="flex items-center gap-2">
                                                <Calendar size={14} className="text-primary" />
                                                {new Date(blog.created_at).toLocaleDateString('vi-VN')}
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            {blog.is_active ? (
                                                <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-lg uppercase tracking-widest">
                                                    Đã đăng (Active)
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-3 py-1 bg-amber-50 text-amber-500 text-[10px] font-bold rounded-lg uppercase tracking-widest">
                                                    Bản nháp (Draft)
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link
                                                    href={`/admin/blogs/edit/${blog.id}`}
                                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-primary hover:border-primary hover:shadow-lg transition-all"
                                                >
                                                    <Edit size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => deleteBlog(blog.id)}
                                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-red-500 hover:border-red-500 hover:shadow-lg transition-all"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
