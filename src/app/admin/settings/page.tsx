'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { motion } from 'framer-motion';
import { Save, RefreshCw, MessageCircle, AlertCircle } from 'lucide-react';

export default function SettingsAdminPage() {
    const [settings, setSettings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        fetchSettings();
    }, []);

    const fetchSettings = async () => {
        const { data, error } = await supabase.from('settings').select('*');
        if (data) setSettings(data);
        setLoading(false);
    };

    const handleUpdate = (key: string, value: string) => {
        setSettings(settings.map(s => s.key === key ? { ...s, value } : s));
    };

    const saveSettings = async () => {
        setSaving(true);
        setMessage({ type: '', text: '' });

        try {
            const updates = settings.map(s => ({
                key: s.key,
                value: s.value,
                updated_at: new Date().toISOString()
            }));

            const { error } = await supabase.from('settings').upsert(updates);

            if (error) throw error;
            setMessage({ type: 'success', text: 'Đã lưu cấu hình thành công!' });
        } catch (error: any) {
            setMessage({ type: 'error', text: 'Lỗi khi lưu: ' + error.message });
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <RefreshCw className="animate-spin text-primary" size={32} />
            </div>
        );
    }

    return (
        <div className="space-y-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-secondary tracking-tight">Cấu hình hệ thống</h1>
                    <p className="text-gray-500 font-medium">Quản lý các thông tin chung của Website</p>
                </div>
                <button
                    onClick={saveSettings}
                    disabled={saving}
                    className="flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold shadow-lg shadow-primary/20 hover:scale-[1.02] transition-all disabled:opacity-50"
                >
                    {saving ? <RefreshCw className="animate-spin" size={20} /> : <Save size={20} />}
                    {saving ? 'Đang lưu...' : 'Lưu thay đổi'}
                </button>
            </div>

            {message.text && (
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`p-4 rounded-xl flex items-center gap-3 ${message.type === 'success' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-red-50 text-red-700 border border-red-100'
                        }`}
                >
                    {message.type === 'success' ? <AlertCircle size={20} /> : <AlertCircle size={20} />}
                    <span className="font-bold">{message.text}</span>
                </motion.div>
            )}

            <div className="bg-white rounded-[2rem] border border-border-custom shadow-sm overflow-hidden">
                <div className="p-8 border-b border-border-custom bg-accent/30">
                    <h3 className="font-black text-secondary flex items-center gap-3">
                        <MessageCircle className="text-primary" size={20} />
                        Thông tin liên hệ & Mạng xã hội
                    </h3>
                </div>
                <div className="p-8 space-y-8">
                    {settings.map((setting) => (
                        <div key={setting.key} className="space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-bold text-secondary uppercase tracking-widest">
                                    {setting.key === 'global_zalo_link' ? 'Link Zalo Tư Vấn' : setting.key}
                                </label>
                                <span className="text-[10px] text-gray-400 font-medium">{setting.description}</span>
                            </div>
                            <input
                                type="text"
                                value={setting.value || ''}
                                onChange={(e) => handleUpdate(setting.key, e.target.value)}
                                className="w-full px-6 py-4 rounded-2xl border border-border-custom focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all font-medium text-secondary"
                                placeholder="Nhập giá trị..."
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-orange-50 border border-orange-100 p-8 rounded-[2rem] flex gap-6 items-start">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-orange-500 shadow-sm flex-shrink-0">
                    <AlertCircle size={24} />
                </div>
                <div className="space-y-2">
                    <h4 className="font-bold text-orange-800">Lưu ý quan trọng</h4>
                    <p className="text-orange-700/80 text-sm leading-relaxed font-medium">
                        Các thay đổi tại đây sẽ áp dụng ngay lập tức cho toàn bộ website (Trang chủ, chi tiết sản phẩm, v.v.).
                        Hãy đảm bảo các đường link hoạt động chính xác trước khi lưu.
                    </p>
                </div>
            </div>
        </div>
    );
}
