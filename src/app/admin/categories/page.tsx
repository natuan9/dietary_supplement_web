'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Edit, Trash2, Loader2, Tags, Save, X } from 'lucide-react';

export default function CategoriesAdminPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<any>(null);
    const [formData, setFormData] = useState({
        name: '',
        slug: '',
        description: ''
    });
    const [submitting, setSubmitting] = useState(false);

    const fetchCategories = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('categories')
            .select('*')
            .order('name');

        if (data) setCategories(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const openModal = (category: any = null) => {
        if (category) {
            setEditingCategory(category);
            setFormData({
                name: category.name,
                slug: category.slug,
                description: category.description || ''
            });
        } else {
            setEditingCategory(null);
            setFormData({ name: '', slug: '', description: '' });
        }
        setIsModalOpen(true);
    };

    const handleNameChange = (name: string) => {
        const slug = name
            .toLowerCase()
            .normalize('NFD')
            .replace(/[\u0300-\u036f]/g, '')
            .replace(/[đĐ]/g, 'd')
            .replace(/([^0-9a-z-\s])/g, '')
            .replace(/(\s+)/g, '-')
            .replace(/-+/g, '-')
            .replace(/^-+|-+$/g, '');

        setFormData({ ...formData, name, slug });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);

        const { error } = editingCategory
            ? await supabase.from('categories').update(formData).eq('id', editingCategory.id)
            : await supabase.from('categories').insert([formData]);

        if (!error) {
            setIsModalOpen(false);
            fetchCategories();
        } else {
            alert(error.message);
        }
        setSubmitting(false);
    };

    const deleteCategory = async (id: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa danh mục này? Các sản phẩm thuộc danh mục này sẽ bị gỡ danh mục.')) return;

        const { error } = await supabase
            .from('categories')
            .delete()
            .eq('id', id);

        if (!error) {
            setCategories(categories.filter(c => c.id !== id));
        } else {
            alert(error.message);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-secondary">Quản lý Danh mục</h1>
                    <p className="text-gray-500 text-sm">Quản lý các danh mục sản phẩm và bài viết</p>
                </div>
                <button
                    onClick={() => openModal()}
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                    <Plus size={20} />
                    <span>Thêm danh mục</span>
                </button>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-secondary/5 overflow-hidden text-secondary">
                {loading ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="animate-spin mb-4" size={48} />
                        <p className="font-bold uppercase tracking-widest text-xs">Đang tải...</p>
                    </div>
                ) : categories.length === 0 ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <Tags size={64} className="mb-6 opacity-10" />
                        <p className="text-xl font-bold text-secondary">Chưa có danh mục nào</p>
                        <p className="text-sm">Hãy bắt đầu thêm danh mục đầu tiên!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Tên danh mục</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Slug</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Mô tả</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400 text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {categories.map((category) => (
                                    <tr key={category.id} className="hover:bg-accent/20 transition-colors group">
                                        <td className="px-8 py-6 font-bold text-secondary">
                                            {category.name}
                                        </td>
                                        <td className="px-8 py-6 text-sm text-gray-400">
                                            {category.slug}
                                        </td>
                                        <td className="px-8 py-6 text-sm text-gray-500 max-w-xs truncate">
                                            {category.description || '---'}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => openModal(category)}
                                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-primary hover:border-primary hover:shadow-lg transition-all"
                                                >
                                                    <Edit size={18} />
                                                </button>
                                                <button
                                                    onClick={() => deleteCategory(category.id)}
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

            {/* Modal */}
            {isModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-secondary/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)}></div>
                    <div className="relative bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
                        <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                            <h3 className="text-xl font-bold text-secondary">
                                {editingCategory ? 'Chỉnh sửa Danh mục' : 'Thêm Danh mục mới'}
                            </h3>
                            <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-secondary">
                                <X size={24} />
                            </button>
                        </div>
                        <form onSubmit={handleSubmit} className="p-8 space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-secondary">Tên danh mục *</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.name}
                                    onChange={(e) => handleNameChange(e.target.value)}
                                    className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="Vd: Vitamins"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-secondary">Slug (Tự động)</label>
                                <input
                                    type="text"
                                    required
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-border-custom bg-gray-50 text-gray-400 outline-none"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-secondary">Mô tả</label>
                                <textarea
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full px-4 py-2 rounded-lg border border-border-custom focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
                                    placeholder="Mô tả ngắn về danh mục..."
                                />
                            </div>
                            <div className="pt-4 flex gap-4">
                                <button
                                    type="submit"
                                    disabled={submitting}
                                    className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95 disabled:opacity-50"
                                >
                                    {submitting ? <Loader2 className="animate-spin" size={20} /> : <Save size={20} />}
                                    <span>{editingCategory ? 'Lưu thay đổi' : 'Tạo danh mục'}</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setIsModalOpen(false)}
                                    className="px-6 py-3 border border-border-custom text-secondary font-bold rounded-xl hover:bg-gray-50 transition-all"
                                >
                                    Hủy
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
