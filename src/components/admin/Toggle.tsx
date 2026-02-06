'use client';

import { motion } from 'framer-motion';

interface ToggleProps {
    label: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    description?: string;
    id: string;
}

export default function Toggle({ label, checked, onChange, description, id }: ToggleProps) {
    return (
        <label
            htmlFor={id}
            className="flex items-center justify-between p-4 bg-white rounded-2xl border border-border-custom hover:border-primary/30 transition-all cursor-pointer group shadow-sm"
        >
            <div className="space-y-1 pr-4">
                <span className="text-sm font-bold text-secondary group-hover:text-primary transition-colors block">
                    {label}
                </span>
                {description && (
                    <p className="text-[10px] text-gray-400 font-medium leading-tight">
                        {description}
                    </p>
                )}
            </div>
            <div className="relative shrink-0">
                <input
                    type="checkbox"
                    id={id}
                    checked={checked}
                    onChange={(e) => onChange(e.target.checked)}
                    className="sr-only"
                />
                <motion.div
                    animate={{
                        backgroundColor: checked ? 'var(--primary, #2ECC71)' : '#E2E8F0',
                    }}
                    className="w-12 h-6 rounded-full relative transition-colors"
                >
                    <motion.div
                        animate={{
                            x: checked ? 26 : 2,
                        }}
                        transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30
                        }}
                        className="absolute top-1 left-0 w-4 h-4 bg-white rounded-full shadow-lg"
                    />
                </motion.div>
            </div>
        </label>
    );
}
