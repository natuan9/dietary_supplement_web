'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Edit, Trash2, ExternalLink, Loader2, Package, Star } from 'lucide-react';
import Link from 'next/link';

export default function ProductsAdminPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*, categories(name)')
            .order('name');

        if (data) setProducts(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const deleteProduct = async (id: string) => {
        if (!confirm('Bạn có chắc chắn muốn xóa sản phẩm này?')) return;

        const { error } = await supabase
            .from('products')
            .delete()
            .eq('id', id);

        if (!error) {
            setProducts(products.filter(p => p.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-secondary">Quản lý Sản phẩm</h1>
                    <p className="text-gray-500 text-sm">Danh sách các sản phẩm đang hiển thị trên website</p>
                </div>
                <Link
                    href="/admin/products/new"
                    className="bg-primary hover:bg-primary/90 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 transition-all shadow-md active:scale-95"
                >
                    <Plus size={20} />
                    <span>Thêm sản phẩm</span>
                </Link>
            </div>

            <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-secondary/5 overflow-hidden text-secondary">
                {loading ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="animate-spin mb-4" size={48} />
                        <p className="font-bold uppercase tracking-widest text-xs">Đang đồng bộ dữ liệu...</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="p-32 flex flex-col items-center justify-center text-gray-400">
                        <Package size={64} className="mb-6 opacity-10" />
                        <p className="text-xl font-bold text-secondary">Kho hàng trống</p>
                        <p className="text-sm">Hãy bắt đầu thêm sản phẩm mới ngay!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-gray-50">
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Sản phẩm</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Giá bán</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Danh mục</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400">Trạng thái</th>
                                    <th className="px-8 py-6 font-bold text-[10px] uppercase tracking-widest text-gray-400 text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-accent/20 transition-colors group">
                                        <td className="px-8 py-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-16 h-16 rounded-2xl overflow-hidden bg-accent/30 border border-gray-100 shrink-0">
                                                    {product.image_url ? (
                                                        <img src={product.image_url} alt={product.name} className="w-full h-full object-contain p-2" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <Package size={24} className="text-gray-200" />
                                                        </div>
                                                    )}
                                                </div>
                                                <div className="space-y-1">
                                                    <p className="font-bold text-secondary group-hover:text-primary transition-colors">{product.name}</p>
                                                    <p className="text-[10px] text-gray-300 font-bold uppercase tracking-widest">ID: {product.id.slice(0, 8)}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6 font-bold text-secondary">
                                            {new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="px-3 py-1 bg-accent text-secondary text-[10px] font-bold rounded-lg uppercase tracking-widest">
                                                {(product.categories as any)?.name || 'N/A'}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 flex flex-col gap-2">
                                            {product.is_active ? (
                                                <span className="inline-flex items-center px-3 py-1 bg-primary/10 text-primary text-[10px] font-bold rounded-lg uppercase tracking-widest w-fit">
                                                    Đang bán (Active)
                                                </span>
                                            ) : (
                                                <span className="inline-flex items-center px-3 py-1 bg-red-50 text-red-500 text-[10px] font-bold rounded-lg uppercase tracking-widest w-fit">
                                                    Dừng bán (Inactive)
                                                </span>
                                            )}
                                            {product.is_featured && (
                                                <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-500 text-[10px] font-bold rounded-lg uppercase tracking-widest w-fit">
                                                    <Star size={10} fill="currentColor" />
                                                    Nổi bật
                                                </span>
                                            )}
                                        </td>
                                        <td className="px-8 py-6 text-right">
                                            <div className="flex items-center justify-end gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <Link
                                                    href={`/admin/products/edit/${product.id}`}
                                                    className="w-10 h-10 flex items-center justify-center bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-primary hover:border-primary hover:shadow-lg transition-all"
                                                >
                                                    <Edit size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => deleteProduct(product.id)}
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
