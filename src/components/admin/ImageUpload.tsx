'use client';

import { useState, useRef } from 'react';
import { supabase } from '@/lib/supabase';
import { Upload, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ImageUploadProps {
    value: string;
    onChange: (url: string) => void;
    label?: string;
}

export default function ImageUpload({ value, onChange, label = "Hình ảnh sản phẩm" }: ImageUploadProps) {
    const [uploading, setUploading] = useState(false);
    const [dragActive, setDragActive] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleUpload = async (file: File) => {
        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
            const filePath = `uploads/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('products')
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('products')
                .getPublicUrl(filePath);

            onChange(publicUrl);
        } catch (error: any) {
            alert('Lỗi khi tải ảnh lên: ' + error.message);
        } finally {
            setUploading(false);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleUpload(e.target.files[0]);
        }
    };

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleUpload(e.dataTransfer.files[0]);
        }
    };

    return (
        <div className="space-y-4">
            <label className="text-sm font-bold text-secondary flex items-center gap-2">
                <ImageIcon size={16} /> {label}
            </label>

            <div
                className={`relative group h-64 rounded-[2rem] border-2 border-dashed transition-all flex flex-col items-center justify-center gap-4 overflow-hidden ${dragActive ? 'border-primary bg-primary/5' : 'border-border-custom bg-accent/20'
                    } ${value ? 'border-solid' : ''}`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => !value && fileInputRef.current?.click()}
            >
                <AnimatePresence mode="wait">
                    {uploading ? (
                        <motion.div
                            key="loading"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="flex flex-col items-center gap-2"
                        >
                            <Loader2 className="animate-spin text-primary" size={32} />
                            <p className="text-xs font-bold text-primary uppercase tracking-widest">Đang tải ảnh lên...</p>
                        </motion.div>
                    ) : value ? (
                        <motion.div
                            key="preview"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="absolute inset-0 w-full h-full"
                        >
                            <img src={value} alt="Preview" className="w-full h-full object-contain p-4" />
                            <div className="absolute inset-0 bg-secondary/0 group-hover:bg-secondary/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onChange('');
                                    }}
                                    className="bg-red-500 text-white p-3 rounded-2xl hover:bg-red-600 transition-all transform hover:scale-110 shadow-xl"
                                >
                                    <X size={20} />
                                </button>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        fileInputRef.current?.click();
                                    }}
                                    className="ml-4 bg-white text-secondary p-3 rounded-2xl hover:bg-primary hover:text-white transition-all transform hover:scale-110 shadow-xl"
                                >
                                    <Upload size={20} />
                                </button>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="empty"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                            <div className="w-16 h-16 rounded-3xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:scale-110 transition-transform">
                                <Upload size={28} />
                            </div>
                            <div className="text-center">
                                <p className="text-sm font-bold text-secondary uppercase tracking-tight">Kéo thả hoặc nhấn để tải ảnh</p>
                                <p className="text-[10px] text-gray-400 font-medium mt-1 uppercase tracking-widest">JPG, PNG, WebP (Tối đa 5MB)</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                <input
                    type="file"
                    className="hidden"
                    ref={fileInputRef}
                    onChange={handleFileChange}
                    accept="image/*"
                />
            </div>
        </div>
    );
}
