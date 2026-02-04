'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { Plus, Edit, Trash2, ExternalLink, Loader2, Package } from 'lucide-react';
import Link from 'next/link';

export default function ProductsAdminPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProducts();
    }, []);

    const fetchProducts = async () => {
        setLoading(true);
        const { data, error } = await supabase
            .from('products')
            .select('*')
            .order('name');

        if (data) setProducts(data);
        setLoading(false);
    };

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

            <div className="bg-white rounded-xl border border-border-custom shadow-sm overflow-hidden text-secondary">
                {loading ? (
                    <div className="p-20 flex flex-col items-center justify-center text-gray-400">
                        <Loader2 className="animate-spin mb-2" size={32} />
                        <p>Đang tải danh sách...</p>
                    </div>
                ) : products.length === 0 ? (
                    <div className="p-20 flex flex-col items-center justify-center text-gray-400">
                        <Package size={48} className="mb-4 opacity-20" />
                        <p>Chưa có sản phẩm nào. Hãy thêm sản phẩm đầu tiên!</p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 border-b border-border-custom">
                                <tr>
                                    <th className="px-6 py-4 font-bold text-sm">Hình ảnh</th>
                                    <th className="px-6 py-4 font-bold text-sm">Tên sản phẩm</th>
                                    <th className="px-6 py-4 font-bold text-sm">Giá</th>
                                    <th className="px-6 py-4 font-bold text-sm">Danh mục</th>
                                    <th className="px-6 py-4 font-bold text-sm">Zalo Link</th>
                                    <th className="px-6 py-4 font-bold text-sm text-right">Thao tác</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-border-custom">
                                {products.map((product) => (
                                    <tr key={product.id} className="hover:bg-accent/50 transition-colors">
                                        <td className="px-6 py-4">
                                            {product.image_url ? (
                                                <img src={product.image_url} alt={product.name} className="w-12 h-12 rounded-lg object-cover border border-border-custom bg-white" />
                                            ) : (
                                                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center border border-border-custom">
                                                    <Package size={20} className="text-gray-300" />
                                                </div>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 font-medium">{product.name}</td>
                                        <td className="px-6 py-4">{new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(product.price)}</td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 bg-accent text-secondary text-xs font-bold rounded-md">
                                                {product.category || 'Chưa phân loại'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            {product.zalo_link && (
                                                <a href={product.zalo_link} target="_blank" rel="noopener noreferrer" className="text-blue-500 hover:text-blue-700">
                                                    <ExternalLink size={16} />
                                                </a>
                                            )}
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2">
                                                <Link
                                                    href={`/admin/products/edit/${product.id}`}
                                                    className="p-2 text-gray-500 hover:bg-gray-100 rounded-lg transition-colors"
                                                >
                                                    <Edit size={18} />
                                                </Link>
                                                <button
                                                    onClick={() => deleteProduct(product.id)}
                                                    className="p-2 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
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
