'use client';

import { useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Upload, X, Image as ImageIcon, Loader2, Plus, GripVertical } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface MultiImageUploadProps {
    images: string[];
    onChange: (urls: string[]) => void;
    label?: string;
}

export default function MultiImageUpload({ images = [], onChange, label = "Thư viện hình ảnh" }: MultiImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpload = async (files: FileList) => {
        try {
            setUploading(true);
            const newUrls: string[] = [...images];

            for (let i = 0; i < files.length; i++) {
                const file = files[i];
                const fileExt = file.name.split('.').pop();
                const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
                const filePath = `products/${fileName}`;

                const { error: uploadError } = await supabase.storage
                    .from('products')
                    .upload(filePath, file);

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('products')
                    .getPublicUrl(filePath);

                newUrls.push(publicUrl);
            }

            onChange(newUrls);
        } catch (error: any) {
            alert('Lỗi khi tải ảnh lên: ' + error.message);
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const removeImage = (index: number) => {
        const newUrls = images.filter((_, i) => i !== index);
        onChange(newUrls);
    };

    const moveImage = (index: number, direction: 'up' | 'down') => {
        if (direction === 'up' && index === 0) return;
        if (direction === 'down' && index === images.length - 1) return;

        const newUrls = [...images];
        const targetIndex = direction === 'up' ? index - 1 : index + 1;
        [newUrls[index], newUrls[targetIndex]] = [newUrls[targetIndex], newUrls[index]];
        onChange(newUrls);
    };

    return (
        <div className="space-y-4">
            <label className="text-sm font-bold text-secondary flex items-center gap-2">
                <ImageIcon size={16} /> {label}
                <span className="text-xs text-gray-400 font-normal">(Ảnh đầu tiên sẽ được dùng làm ảnh đại diện)</span>
            </label>

            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
                <AnimatePresence>
                    {images.map((url, index) => (
                        <motion.div
                            key={url}
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            className="relative group aspect-square rounded-2xl border border-border-custom overflow-hidden bg-accent/20"
                        >
                            <img src={url} alt={`Product ${index}`} className="w-full h-full object-contain p-2" />

                            <div className="absolute inset-0 bg-secondary/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => moveImage(index, 'up')}
                                        disabled={index === 0}
                                        className="bg-white text-secondary p-1.5 rounded-lg hover:bg-primary hover:text-white transition-all disabled:opacity-30"
                                        title="Chuyển lên"
                                    >
                                        <Plus size={14} className="rotate-45" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => moveImage(index, 'down')}
                                        disabled={index === images.length - 1}
                                        className="bg-white text-secondary p-1.5 rounded-lg hover:bg-primary hover:text-white transition-all disabled:opacity-30"
                                        title="Chuyển xuống"
                                    >
                                        <Plus size={14} className="-rotate-45" />
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => removeImage(index)}
                                    className="bg-red-500 text-white p-2 rounded-xl hover:bg-red-600 transition-all shadow-lg"
                                    title="Xóa ảnh"
                                >
                                    <X size={16} />
                                </button>
                            </div>

                            {index === 0 && (
                                <div className="absolute top-2 left-2 bg-primary text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest shadow-sm">
                                    Ảnh chính
                                </div>
                            )}
                        </motion.div>
                    ))}
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                    className="aspect-square rounded-2xl border-2 border-dashed border-border-custom bg-accent/10 flex flex-col items-center justify-center gap-2 hover:bg-white hover:border-primary transition-all group disabled:opacity-50"
                >
                    {uploading ? (
                        <Loader2 className="animate-spin text-primary" size={24} />
                    ) : (
                        <>
                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                                <Plus size={20} />
                            </div>
                            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Thêm ảnh</span>
                        </>
                    )}
                </button>
            </div>

            <input
                type="file"
                multiple
                className="hidden"
                ref={fileInputRef}
                onChange={(e) => e.target.files && handleUpload(e.target.files)}
                accept="image/*"
            />
        </div>
    );
}
