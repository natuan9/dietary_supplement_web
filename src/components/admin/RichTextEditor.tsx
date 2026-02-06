'use client';

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import Link from '@tiptap/extension-link';
import Highlight from '@tiptap/extension-highlight';
import Placeholder from '@tiptap/extension-placeholder';
import { Extension } from '@tiptap/core';
import { useState, useRef } from 'react';
import Image from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import { supabase } from '@/lib/supabase';
// Remove the problematic community extension import
// import { FontSize } from 'tiptap-extension-font-size';
import {
    Bold,
    Italic,
    Underline as UnderlineIcon,
    AlignLeft,
    AlignCenter,
    AlignRight,
    Link as LinkIcon,
    Type,
    Highlighter,
    Heading1,
    Heading2,
    List,
    ListOrdered,
    Undo,
    Redo,
    Palette,
    Baseline, // Use Baseline as a safer alternative or just check availability
    Loader2,
    Image as ImageIcon,
    Table as TableIcon,
    Table2,
    Grid2X2,
    BetweenVerticalStart,
    BetweenHorizontalStart,
    Rows,
    Columns,
    XCircle,
    CopyPlus
} from 'lucide-react';

const FontSize = Extension.create({
    name: 'fontSize',
    addOptions() {
        return {
            types: ['textStyle'],
        }
    },
    addGlobalAttributes() {
        return [
            {
                types: this.options.types,
                attributes: {
                    fontSize: {
                        default: null,
                        parseHTML: element => element.style.fontSize,
                        renderHTML: attributes => {
                            if (!attributes.fontSize) {
                                return {}
                            }
                            return {
                                style: `font-size: ${attributes.fontSize}`,
                            }
                        },
                    },
                },
            },
        ]
    },
});

interface RichTextEditorProps {
    content: string;
    onChange: (content: string) => void;
    placeholder?: string;
}

const MenuButton = ({
    onClick,
    isActive = false,
    children,
    title,
    disabled = false
}: {
    onClick: () => void;
    isActive?: boolean;
    children: React.ReactNode;
    title: string;
    disabled?: boolean;
}) => (
    <button
        type="button"
        onClick={onClick}
        title={title}
        disabled={disabled}
        className={`p-2 rounded-lg transition-all ${isActive
            ? 'bg-primary text-white shadow-md'
            : 'text-secondary hover:bg-accent/50'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
        {children}
    </button>
);

const FONT_SIZES = ['12px', '14px', '16px', '18px', '20px', '24px', '30px', '36px'];

export default function RichTextEditor({ content, onChange, placeholder = "Bắt đầu viết nội dung..." }: RichTextEditorProps) {
    const [, setTick] = useState(0);
    const [uploading, setUploading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit,
            Underline,
            TextStyle,
            Color,
            FontSize,
            Image.configure({
                inline: true,
                allowBase64: true,
            }),
            Highlight.configure({ multicolor: true }),
            TextAlign.configure({
                types: ['heading', 'paragraph'],
            }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    class: 'text-primary underline cursor-pointer',
                },
            }),
            Placeholder.configure({
                placeholder,
            }),
            Table.configure({
                resizable: true,
                HTMLAttributes: {
                    class: 'border-collapse table-auto w-full my-4',
                },
            }),
            TableRow,
            TableHeader,
            TableCell,
        ],
        content: content,
        onUpdate: ({ editor }) => {
            onChange(editor.getHTML());
        },
        onTransaction: () => {
            // Force re-render to update toolbar state
            setTick(tick => tick + 1);
        },
        editorProps: {
            attributes: {
                class: 'prose prose-lg max-w-none focus:outline-none min-h-[400px] p-6',
            },
        },
    });

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file || !editor) return;

        try {
            setUploading(true);
            const fileExt = file.name.split('.').pop();
            const fileName = `${Math.random().toString(36).substring(2)}-${Date.now()}.${fileExt}`;
            const filePath = `blog-images/${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from('products') // Using 'products' bucket as generic storage for now, ideally should create 'blogs' bucket
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            const { data: { publicUrl } } = supabase.storage
                .from('products')
                .getPublicUrl(filePath);

            editor.chain().focus().setImage({ src: publicUrl }).run();
        } catch (error: any) {
            alert('Lỗi khi tải ảnh lên: ' + error.message);
        } finally {
            setUploading(false);
            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    if (!editor) return null;

    const setLink = () => {
        const previousUrl = editor.getAttributes('link').href;
        const url = window.prompt('URL link:', previousUrl);

        if (url === null) return;
        if (url === '') {
            editor.chain().focus().extendMarkRange('link').unsetLink().run();
            return;
        }
        editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run();
    };

    const handleAlign = (alignment: 'left' | 'center' | 'right') => {
        if (editor.isActive('image')) {
            // If image is selected, apply alignment to the parent paragraph
            editor.chain().focus().command(({ state, dispatch }) => {
                if (dispatch) {
                    const { selection } = state;
                    const parentPos = selection.$from.before();
                    const parent = selection.$from.parent;

                    if (parent && parent.type.name === 'paragraph') {
                        const tr = state.tr.setNodeMarkup(parentPos, undefined, {
                            ...parent.attrs,
                            textAlign: alignment
                        });
                        dispatch(tr);
                        return true;
                    }
                }
                return false;
            }).run();
        } else {
            editor.chain().focus().setTextAlign(alignment).run();
        }
    };

    return (
        <div className="border border-border-custom rounded-[2rem] overflow-hidden bg-white shadow-sm ring-offset-background focus-within:ring-2 focus-within:ring-primary/20 transition-all">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-1 p-3 bg-accent/20 border-b border-border-custom sticky top-0 z-10 backdrop-blur-md">
                <div className="flex items-center gap-1 pr-2 border-r border-border-custom">
                    <MenuButton
                        onClick={() => editor.chain().focus().undo().run()}
                        title="Hoàn tác"
                    >
                        <Undo size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().redo().run()}
                        title="Làm lại"
                    >
                        <Redo size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                        isActive={editor.isActive('heading', { level: 1 })}
                        title="Tiêu đề 1"
                    >
                        <Heading1 size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                        isActive={editor.isActive('heading', { level: 2 })}
                        title="Tiêu đề 2"
                    >
                        <Heading2 size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().setParagraph().run()}
                        isActive={editor.isActive('paragraph')}
                        title="Văn bản"
                    >
                        <Type size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <div className="flex items-center gap-1 bg-white/50 rounded-lg p-1 border border-border-custom">
                        <Baseline size={14} className="text-gray-400 ml-1" />
                        <select
                            onChange={(e) => {
                                const size = e.target.value;
                                editor.chain().focus().setMark('textStyle', { fontSize: size }).run();
                            }}
                            value={editor.getAttributes('textStyle').fontSize || '16px'}
                            className="bg-transparent text-xs font-bold text-secondary outline-none cursor-pointer px-1 py-1"
                            title="Kích thước chữ"
                        >
                            {FONT_SIZES.map(size => (
                                <option key={size} value={size}>{size}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleBold().run()}
                        isActive={editor.isActive('bold')}
                        title="In đậm"
                    >
                        <Bold size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleItalic().run()}
                        isActive={editor.isActive('italic')}
                        title="In nghiêng"
                    >
                        <Italic size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleUnderline().run()}
                        isActive={editor.isActive('underline')}
                        title="Gạch chân"
                    >
                        <UnderlineIcon size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <MenuButton
                        onClick={() => handleAlign('left')}
                        isActive={editor.isActive({ textAlign: 'left' })}
                        title="Căn trái"
                    >
                        <AlignLeft size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => handleAlign('center')}
                        isActive={editor.isActive({ textAlign: 'center' })}
                        title="Căn giữa"
                    >
                        <AlignCenter size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => handleAlign('right')}
                        isActive={editor.isActive({ textAlign: 'right' })}
                        title="Căn phải"
                    >
                        <AlignRight size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleBulletList().run()}
                        isActive={editor.isActive('bulletList')}
                        title="Danh sách dấu chấm"
                    >
                        <List size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleOrderedList().run()}
                        isActive={editor.isActive('orderedList')}
                        title="Danh sách số"
                    >
                        <ListOrdered size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 px-2 border-r border-border-custom">
                    <input
                        type="color"
                        onInput={(e) => editor.chain().focus().setColor((e.target as HTMLInputElement).value).run()}
                        className="w-8 h-8 rounded cursor-pointer border-none bg-transparent"
                        title="Màu chữ"
                    />
                    <MenuButton
                        onClick={() => editor.chain().focus().toggleHighlight({ color: '#ffcc00' }).run()}
                        isActive={editor.isActive('highlight')}
                        title="Highlight"
                    >
                        <Highlighter size={18} />
                    </MenuButton>
                </div>

                <div className="flex items-center gap-1 pl-2">
                    <MenuButton
                        onClick={setLink}
                        isActive={editor.isActive('link')}
                        title="Thêm liên kết"
                    >
                        <LinkIcon size={18} />
                    </MenuButton>
                    <MenuButton
                        onClick={() => fileInputRef.current?.click()}
                        title="Chèn ảnh"
                        disabled={uploading}
                    >
                        {uploading ? <Loader2 size={18} className="animate-spin text-primary" /> : <ImageIcon size={18} />}
                    </MenuButton>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleImageUpload}
                    />
                </div>

                <div className="flex items-center gap-1 pl-2">
                    <MenuButton
                        onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
                        title="Chèn bảng"
                    >
                        <TableIcon size={18} />
                    </MenuButton>

                    {editor.isActive('table') && (
                        <div className="flex items-center gap-1 animate-in slide-in-from-left-2 duration-300">
                            <MenuButton
                                onClick={() => editor.chain().focus().addColumnBefore().run()}
                                title="Thêm cột trước"
                            >
                                <BetweenVerticalStart size={18} className="rotate-180" />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().addColumnAfter().run()}
                                title="Thêm cột sau"
                            >
                                <BetweenVerticalStart size={18} />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().addRowBefore().run()}
                                title="Thêm hàng trước"
                            >
                                <BetweenHorizontalStart size={18} className="rotate-180" />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().addRowAfter().run()}
                                title="Thêm hàng sau"
                            >
                                <BetweenHorizontalStart size={18} />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().deleteColumn().run()}
                                title="Xóa cột"
                            >
                                <Columns size={18} className="text-red-500" />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().deleteRow().run()}
                                title="Xóa hàng"
                            >
                                <Rows size={18} className="text-red-500" />
                            </MenuButton>
                            <MenuButton
                                onClick={() => editor.chain().focus().deleteTable().run()}
                                title="Xóa bảng"
                            >
                                <XCircle size={18} className="text-red-600" />
                            </MenuButton>
                        </div>
                    )}
                </div>
            </div>

            {/* Editor Surface */}
            <div className="bg-white">
                <EditorContent editor={editor} />
            </div>

            {/* Bottom Info */}
            <div className="px-6 py-2 bg-accent/10 border-t border-border-custom flex justify-between items-center">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                    {editor.storage.characterCount?.characters?.() || 0} ký tự
                </div>
                <div className="text-[10px] font-bold text-primary uppercase tracking-widest flex gap-4">
                    <span>Advanced Editor Active</span>
                    <span>Tiptap Editor</span>
                </div>
            </div>

            <style jsx global>{`
                .tiptap p.is-editor-empty:first-child::before {
                    content: attr(data-placeholder);
                    float: left;
                    color: #adb5bd;
                    pointer-events: none;
                    height: 0;
                }
                .prose {
                    color: var(--secondary);
                }
                .prose h1, .prose h2 {
                    color: var(--secondary);
                    margin-top: 1.5em;
                    margin-bottom: 0.5em;
                }
                .prose a {
                    color: var(--primary);
                    text-decoration: underline;
                }
                /* Ensure images respect text alignment */
                .prose img {
                    display: inline-block;
                    margin: 0;
                    vertical-align: bottom;
                }
                .tiptap img.ProseMirror-selectednode {
                    outline: 3px solid var(--primary);
                    border-radius: 4px;
                }
                /* Table Styles */
                .tiptap table {
                    border-collapse: collapse;
                    table-layout: fixed;
                    width: 100%;
                    margin: 2rem 0;
                    overflow: hidden;
                }
                .tiptap table td,
                .tiptap table th {
                    min-width: 1em;
                    border: 2px solid #ced4da;
                    padding: 8px 12px;
                    vertical-align: top;
                    box-sizing: border-box;
                    position: relative;
                }
                .tiptap table th {
                    font-weight: bold;
                    text-align: left;
                    background-color: #f8f9fa;
                }
                .tiptap table .selectedCell:after {
                    z-index: 2;
                    position: absolute;
                    content: "";
                    left: 0; right: 0; top: 0; bottom: 0;
                    background: rgba(200, 200, 255, 0.4);
                    pointer-events: none;
                }
                .tiptap table .column-resize-handle {
                    position: absolute;
                    right: -2px;
                    top: 0;
                    bottom: -2px;
                    width: 4px;
                    background-color: #adf;
                    pointer-events: none;
                }
                .tiptap table .tableWrapper {
                    overflow-x: auto;
                }
                .tiptap table {
                    margin-left: 0;
                    margin-right: 0;
                }
            `}</style>
        </div>
    );
}
