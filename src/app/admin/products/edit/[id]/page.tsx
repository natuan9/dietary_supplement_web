'use client';

import { useState, useEffect, use } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { Save, Loader2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import MultiImageUpload from '@/components/admin/MultiImageUpload';
import Toggle from '@/components/admin/Toggle';
import RichTextEditor from '@/components/admin/RichTextEditor';

export default function ProductFormPage({ params }: { params: Promise<{ id?: string }> }) {
    const resolvedParams = use(params);
    const id = resolvedParams?.id;
    const isEditing = !!id;

    const [formData, setFormData] = useState({
        name: '',
        description: '',
        price: '',
        category_id: '',
        image_url: '',
        images: [] as string[],
        is_featured: false,
        is_active: true,
        // Technical Specs
        dosage_form: '',
        specifications: '',
        manufacturer: '',
        country_of_origin: '',
        ingredients: '',
        expiry_date: '',
        // Detailed Content
        detailed_description: '',
        composition: '',
        uses: '',
        usage: '',
        side_effects: '',
        notes: '',
        storage: '',
    });

    const [categories, setCategories] = useState<any[]>([]);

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
                        category_id: data.category_id || '',
                        is_active: data.is_active ?? true,
                        images: data.images || (data.image_url ? [data.image_url] : []),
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
            console.error(error);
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

            <form onSubmit={handleSubmit} className="bg-white rounded-xl border border-border-custom shadow-sm p-6 md:p-8 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-border-custom">
                    <Toggle
                        id="is_active"
                        label="Sản phẩm đang kinh doanh"
                        description={formData.is_active ? "Khách hàng có thể nhìn thấy sản phẩm này" : "Sản phẩm sẽ bị ẩn khỏi cửa hàng"}
                        checked={formData.is_active}
                        onChange={(checked) => setFormData({ ...formData, is_active: checked })}
                    />
                    <Toggle
                        id="is_featured"
                        label="Sản phẩm nổi bật"
                        description={formData.is_featured ? "Sẽ hiển thị ở mục Sản phẩm nổi bật" : "Sản phẩm thông thường"}
                        checked={formData.is_featured}
                        onChange={(checked) => setFormData({ ...formData, is_featured: checked })}
                    />
                </div>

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
                        <label className="text-sm font-bold text-secondary">Danh mục *</label>
                        <select
                            required
                            value={formData.category_id}
                            onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                            className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all appearance-none bg-white font-medium"
                        >
                            <option value="">Chọn danh mục</option>
                            {categories.map((cat) => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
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
                </div>

                <div className="space-y-4 pt-6 border-t border-border-custom">
                    <h3 className="text-lg font-bold text-secondary">Hình ảnh & Truyền thông</h3>
                    <MultiImageUpload
                        images={formData.images}
                        onChange={(urls) => setFormData({
                            ...formData,
                            images: urls,
                            image_url: urls[0] || '' // Sync main image_url with first image
                        })}
                    />
                </div>

                <div className="space-y-4 pt-6 border-t border-border-custom">
                    <h3 className="text-lg font-bold text-secondary">Thông số kỹ thuật</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {[
                            { id: 'dosage_form', label: 'Dạng bào chế', placeholder: 'Vd: Viên nén, Siro...' },
                            { id: 'specifications', label: 'Quy cách', placeholder: 'Vd: Hộp 30 viên' },
                            { id: 'manufacturer', label: 'Nhà sản xuất', placeholder: 'Vd: Pfizer' },
                            { id: 'country_of_origin', label: 'Nước sản xuất', placeholder: 'Vd: Mỹ' },
                            { id: 'expiry_date', label: 'Hạn sử dụng', placeholder: 'Vd: 36 tháng kể từ ngày sản xuất' },
                        ].map((field) => (
                            <div key={field.id} className="space-y-2">
                                <label className="text-sm font-bold text-secondary">{field.label}</label>
                                <input
                                    type="text"
                                    value={(formData as any)[field.id] || ''}
                                    onChange={(e) => setFormData({ ...formData, [field.id]: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder={field.placeholder}
                                />
                            </div>
                        ))}
                        <div className="space-y-2 md:col-span-2">
                            <label className="text-sm font-bold text-secondary">Thành phần (Tóm tắt)</label>
                            <input
                                type="text"
                                value={formData.ingredients || ''}
                                onChange={(e) => setFormData({ ...formData, ingredients: e.target.value })}
                                className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                placeholder="Vd: Vitamin C 500mg, Kẽm 10mg..."
                            />
                        </div>
                    </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-border-custom">
                    <h3 className="text-lg font-bold text-secondary">Nội dung chi tiết</h3>

                    {[
                        { id: 'detailed_description', label: 'Mô tả chi tiết' },
                        { id: 'composition', label: 'Thành phần chi tiết' },
                        { id: 'uses', label: 'Công dụng' },
                        { id: 'usage', label: 'Cách dùng' },
                        { id: 'side_effects', label: 'Tác dụng phụ' },
                        { id: 'notes', label: 'Lưu ý' },
                        { id: 'storage', label: 'Bảo quản' },
                    ].map((field) => (
                        <div key={field.id} className="space-y-3">
                            <label className="text-sm font-bold text-secondary">{field.label}</label>
                            <RichTextEditor
                                content={(formData as any)[field.id] || ''}
                                onChange={(content) => setFormData({ ...formData, [field.id]: content })}
                                placeholder={`Nhập nội dung ${field.label.toLowerCase()}...`}
                            />
                        </div>
                    ))}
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
