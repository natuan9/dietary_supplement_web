'use client';

import { useState, useEffect, use } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Save, Loader2, ArrowLeft, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';

export default function ProductFormPage({ params }: { params: Promise<{ id?: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams?.id;
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category: '',
        image_url: '',
        zalo_link: 'https://zalo.me/your_phone',
        is_featured: false,
    });

    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(isEditing);
    const router = useRouter();

    useEffect(() => {
        if (isEditing) {
            const fetchProduct = async () => {
                const { data, error } = await supabase
                    .from('products')
                    .select('*')
                    .eq('id', id)
                    .single();

                if (data) {
                    setFormData({
                        ...data,
                        price: data.price.toString(),
                    });
                }
                setFetching(false);
            };
            fetchProduct();
        }
    }, [id, isEditing]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const payload = {
            ...formData,
            price: parseFloat(formData.price),
        };

        const { error } = isEditing
            ? await supabase.from('products').update(payload).eq('id', id)
            : await supabase.from('products').insert([payload]);

        if (!error) {
            router.push('/admin/products');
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
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Link href="/admin/products" className="p-2 hover:bg-white rounded-lg transition-colors border border-transparent hover:border-border-custom">
                    <ArrowLeft size={20} />
                </Link>
                <h1 className="text-2xl font-bold text-secondary">
                    {isEditing ? 'Chỉnh sửa Sản phẩm' : 'Thêm Sản phẩm mới'}
                </h1>
            </div>

            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border-custom shadow-sm p-6 md:p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Tên sản phẩm *</label>
                        <input
                            type="text"
                            required
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Vd: Omega-3 Fish Oil"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Danh mục</label>
                        <input
                            type="text"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="Vd: Vitamins, Giảm cân..."
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Giá (VNĐ) *</label>
                        <input
                            type="number"
                            required
                            value={formData.price}
                            onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="450000"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-secondary">Zalo Link *</label>
                        <input
                            type="url"
                            required
                            value={formData.zalo_link}
                            onChange={(e) => setFormData({ ...formData, zalo_link: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                            placeholder="https://zalo.me/..."
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary">URL Hình ảnh</label>
                    <div className="flex gap-4">
                        <div className="flex-1">
                            <input
                                type="text"
                                value={formData.image_url}
                                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                                className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="https://example.com/image.jpg"
                            />
                        </div>
                        {formData.image_url && (
                            <div className="w-12 h-12 rounded-lg overflow-hidden border border-border-custom">
                                <img src={formData.image_url} alt="Preview" className="w-full h-full object-cover" />
                            </div>
                        )}
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-bold text-secondary">Mô tả sản phẩm</label>
                    <textarea
                        rows={4}
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                        className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                        placeholder="Thông tin chi tiết về sản phẩm, công dụng, thành phần..."
                    />
                </div>

                <div className="flex items-center gap-3">
                    <input
                        type="checkbox"
                        id="is_featured"
                        checked={formData.is_featured}
                        onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                        className="w-5 h-5 accent-primary rounded cursor-pointer"
                    />
                    <label htmlFor="is_featured" className="text-sm font-bold text-secondary cursor-pointer">
                        Hiển thị là sản phẩm nổi bật trên trang chủ
                    </label>
                </div>

                <div className="pt-6 border-t border-border-custom flex gap-4">
                    <button
                        type="submit"
                        disabled={loading}
                        className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-lg flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 disabled:opacity-50"
                    >
                        {loading ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                        <span>{isEditing ? 'Lưu thay đổi' : 'Tạo sản phẩm'}</span>
                    </button>
                    <Link
                        href="/admin/products"
                        className="px-6 py-3 border border-border-custom text-secondary font-bold rounded-lg hover:bg-gray-50 flex items-center justify-center transition-all"
                    >
                        Hủy
                    </Link>
                </div>
            </form>
        </div>
    );
}
