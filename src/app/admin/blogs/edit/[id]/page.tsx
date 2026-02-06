'use client';

import { useState, useEffect, use } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Save, Loader2, ArrowLeft, Type, Link as LinkIcon } from 'lucide-react';
import Link from 'next/link';
import ImageUpload from '@/components/admin/ImageUpload';
import RichTextEditor from '@/components/admin/RichTextEditor';
import Toggle from '@/components/admin/Toggle';
import BlogPreviewModal from '@/components/admin/BlogPreviewModal';

export default function BlogFormPage({ params }: { params: Promise<{ id?: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams?.id;
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        title: '',
        slug: '',
        summary: '',
        content: '',
        category_id: '',
        thumbnail: '',
        is_active: true,
    });

    const [categories, setCategories] = useState<any[]>([]);
    const [showPreview, setShowPreview] = useState(false);

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditing);
    const router = useRouter();

    useEffect(() => {
        const fetchCategories = async () => {
            const { data } = await supabase.from('categories').select('*').order('name');
            if (data) setCategories(data);
        };
        fetchCategories();

        if (isEditing) {
            const fetchBlog = async () => {
                const { data, error } = await supabase
                    .from('blogs')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (data) {
                    setFormData({
                        ...data,
                        category_id: data.category_id || '',
                        is_active: data.is_active ?? true,
                    });
                }
                setFetching(false);
            };
            fetchBlog();
        }
    }, [id, isEditing]);

    const generateSlug = (title: string) => {
        return title
            .toLowerCase()
            .replace(/[àáạảãâầấậẩẫăằắặẳẵ]/g, "a")
            .replace(/[èéẹẻẽêềếệểễ]/g, "e")
            .replace(/[ìíịỉĩ]/g, "i")
            .replace(/[òóọỏõôồốộổỗơờớợởỡ]/g, "o")
            .replace(/[ùúụủũưừứựửữ]/g, "u")
            .replace(/[ỳýỵỷỹ]/g, "y")
            .replace(/đ/g, "d")
            .replace(/([^0-9a-z-\s])/g, "")
            .replace(/(\s+)/g, "-")
            .replace(/-+/g, "-")
            .replace(/^-+|-+$/g, "");
    };

    const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const title = e.target.value;
        setFormData({
            ...formData,
            title,
            slug: isEditing ? formData.slug : generateSlug(title),
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const { data: { user } } = await supabase.auth.getUser();

        const payload = {
            ...formData,
            user_id: user?.id,
        };

        const { error } = isEditing
            ? await supabase.from('blogs').update(formData).eq('id', id)
            : await supabase.from('blogs').insert([payload]);

        if (!error) {
            router.push('/admin/blogs');
        } else {
            alert(error.message);
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="flex items-center justify-center p-20">
                <Loader2 className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/blogs" className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border-custom">
                    <ArrowLeft size={20} />
                </Link>
                <h1 className="text-2xl font-bold text-secondary">
                    {isEditing ? 'Chỉnh sửa Bài viết' : 'Viết Bài mới'}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border-custom shadow-sm p-6 md:p-8 space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-border-custom">
                    <div className="space-y-1">
                        <h2 className="text-lg font-bold text-secondary">Trạng thái xuất bản</h2>
                        <p className="text-xs text-gray-400 font-medium">Kiểm soát bài viết có được hiển thị công khai hay không</p>
                    </div>
                    <div className="w-full md:w-72">
                        <Toggle
                            id="is_active"
                            label="Hiển thị bài viết"
                            description={formData.is_active ? "Bài viết đang ở chế độ Công khai" : "Bài viết đang ở chế độ Nháp"}
                            checked={formData.is_active}
                            onChange={(checked) => setFormData({ ...formData, is_active: checked })}
                        />
                    </div>
                </div>

                <div className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Tiêu đề bài viết *</label>
                        <input
                            type="text"
                            required
                            value={formData.title}
                            onChange={handleTitleChange}
                            className="w-full px-4 py-2 text-lg font-bold rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Nhập tiêu đề hấp dẫn..."
                        />
                    </div>

                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-bold text-secondary flex items-center gap-1.5">
                                <LinkIcon size={14} /> Đường dẫn (Slug) *
                            </label>
                            <input
                                type="text"
                                required
                                value={formData.slug}
                                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all text-gray-500 bg-gray-50"
                                placeholder="duong-dan-bai-viet"
                            />
                        </div>
                        <div className="flex-1 space-y-2">
                            <label className="text-sm font-bold text-secondary flex items-center gap-1.5">
                                <Type size={14} /> Danh mục *
                            </label>
                            <select
                                required
                                value={formData.category_id}
                                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                                className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none bg-white"
                            >
                                <option value="">Chọn danh mục</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <ImageUpload
                        value={formData.thumbnail}
                        onChange={(url) => setFormData({ ...formData, thumbnail: url })}
                        label="Hình ảnh bài viết"
                    />

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Tóm tắt ngắn</label>
                        <textarea
                            rows={2}
                            value={formData.summary}
                            onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Nội dung hiển thị ngắn gọn ở danh sách bài viết..."
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Nội dung bài viết *</label>
                        <RichTextEditor
                            content={formData.content}
                            onChange={(content) => setFormData({ ...formData, content })}
                        />
                    </div>


                    <div className="pt-6 border-t border-border-custom flex gap-4">
                        <button
                            type="button"
                            onClick={() => setShowPreview(true)}
                            className="px-6 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white flex items-center justify-center gap-2 transition-all"
                        >
                            Xem trước
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50"
                        >
                            {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                            <span>{isEditing ? 'Lưu thay đổi' : 'Xuất bản bài viết'}</span>
                        </button>
                        <Link
                            href="/admin/blogs"
                            className="px-6 py-3 border border-border-custom text-secondary font-bold rounded-lg hover:bg-gray-50 flex items-center justify-center transition-all"
                        >
                            Hủy
                        </Link>
                    </div>
                </div>
            </form>

            <BlogPreviewModal
                isOpen={showPreview}
                onClose={() => setShowPreview(false)}
                data={formData}
                categories={categories}
            />
        </div>
    );
}
