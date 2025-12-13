import React, { useEffect } from "react";
import { useEditor, EditorContent, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Strike from "@tiptap/extension-strike";
import Link from "@tiptap/extension-link";
import Heading from "@tiptap/extension-heading";
import Blockquote from "@tiptap/extension-blockquote";
import CodeBlock from "@tiptap/extension-code-block";
import BulletList from "@tiptap/extension-bullet-list";
import OrderedList from "@tiptap/extension-ordered-list";
import ListItem from "@tiptap/extension-list-item";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { Icon } from "@iconify/react";
import AlignDropdown from "./AlignDropdown";
import { debounce } from "lodash";

interface Props {
  value: string;
  onChange?: (content: string) => void;
}

const extensions = [
  StarterKit,
  Underline,
  Strike,
  Link.configure({ openOnClick: false }),
  Heading.configure({ levels: [1, 2, 3] }),
  Blockquote,
  CodeBlock,
  BulletList,
  OrderedList,
  ListItem,
  TextStyle,
  Color,
  Image.configure({ inline: true }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
];

function Toolbar({ editor }: { editor: any }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => ({
      // History
      canUndo: ctx.editor.can().chain().undo().run() ?? false,
      canRedo: ctx.editor.can().chain().redo().run() ?? false,
      
      // Text formatting
      isBold: ctx.editor.isActive("bold") ?? false,
      canBold: ctx.editor.can().chain().toggleBold().run() ?? false,
      isItalic: ctx.editor.isActive("italic") ?? false,
      canItalic: ctx.editor.can().chain().toggleItalic().run() ?? false,
      isUnderline: ctx.editor.isActive("underline") ?? false,
      canUnderline: ctx.editor.can().chain().toggleUnderline().run() ?? false,
      isStrike: ctx.editor.isActive("strike") ?? false,
      canStrike: ctx.editor.can().chain().toggleStrike().run() ?? false,
      
      // Paragraph and Headings
      isParagraph: ctx.editor.isActive("paragraph") ?? false,
      isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
      isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
      isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
      
      // Lists
      isBulletList: ctx.editor.isActive("bulletList") ?? false,
      canBulletList: ctx.editor.can().chain().toggleBulletList().run() ?? false,
      isOrderedList: ctx.editor.isActive("orderedList") ?? false,
      canOrderedList: ctx.editor.can().chain().toggleOrderedList().run() ?? false,
      
      // Block elements
      isBlockquote: ctx.editor.isActive("blockquote") ?? false,
      canBlockquote: ctx.editor.can().chain().toggleBlockquote().run() ?? false,
      isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
      canCodeBlock: ctx.editor.can().chain().toggleCodeBlock().run() ?? false,
      
      // Clear formatting
      canClearMarks: ctx.editor.can().chain().unsetAllMarks().run() ?? false,
    }),
  });

  const addImage = () => {
    const url = window.prompt("Enter image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setColor = (color: string) => {
    editor.chain().focus().setColor(color).run();
  };

  const insertLink = () => {
    const url = window.prompt("Enter URL");
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  return (
    <div className="flex flex-wrap items-center p-2 space-x-4">
      {/* Undo / Redo */}
      <button
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editorState.canUndo}
        className={`p-1 rounded ${editorState.canUndo ? 'hover:bg-gray-100' : 'opacity-50 cursor-not-allowed'}`}
      >
        <Icon icon="qlementine-icons:undo-16" />
      </button>
      <button
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editorState.canRedo}
        className={`p-1 rounded ${editorState.canRedo ? 'hover:bg-gray-100' : 'opacity-50 cursor-not-allowed'}`}
      >
        <Icon icon="qlementine-icons:redo-16" />
      </button>

      {/* Headings */}
      <select
        defaultValue="0"
        className="px-3 py-1 border border-gray-300 rounded"
        onChange={(e) => {
          const level = Number(e.target.value);
          editor.chain().focus();
          if (level === 0) {
            editor.chain().focus().setParagraph().run();
          } else {
            editor.chain().focus().toggleHeading({ level }).run();
          }
        }}
      >
        <option value="0">Normal</option>
        <option value="1">H1</option>
        <option value="2">H2</option>
        <option value="3">H3</option>
      </select>

      {/* Color Picker */}
      <input
        type="color"
        onChange={(e) => setColor(e.target.value)}
        className="w-5 h-6 rounded-md cursor-pointer"
      />

      {/* Text Formatting */}
      <div className="flex items-center gap-x-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          disabled={!editorState.canBold}
          className={`p-1 rounded ${editorState.isBold ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canBold ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Icon icon="material-symbols-light:format-bold" className="w-6 h-6" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          disabled={!editorState.canItalic}
          className={`p-1 rounded ${editorState.isItalic ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canItalic ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Icon icon="ant-design:italic-outlined" className="w-5 h-5" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          disabled={!editorState.canUnderline}
          className={`p-1 rounded ${editorState.isUnderline ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canUnderline ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Icon icon="ph:text-underline-bold" className="w-5 h-5" />
        </button>

        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          disabled={!editorState.canStrike}
          className={`p-1 rounded ${editorState.isStrike ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canStrike ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Icon icon="carbon:text-strikethrough" className="w-5 h-5" />
        </button>

        <button
          onClick={() => editor.chain().focus().unsetAllMarks().run()}
          disabled={!editorState.canClearMarks}
          className={`p-1 rounded hover:bg-gray-100 ${!editorState.canClearMarks ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <Icon icon="carbon:text-clear-format" className="w-5 h-5" />
        </button>
      </div>

      {/* Lists */}
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        disabled={!editorState.canBulletList}
        className={`p-1 rounded ${editorState.isBulletList ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canBulletList ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Icon icon="carbon:list-bulleted" className="w-5 h-5" />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        disabled={!editorState.canOrderedList}
        className={`p-1 rounded ${editorState.isOrderedList ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canOrderedList ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Icon icon="carbon:list-numbered" className="w-5 h-5" />
      </button>

      {/* Quote & Code */}
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        disabled={!editorState.canBlockquote}
        className={`p-1 rounded ${editorState.isBlockquote ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canBlockquote ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Icon icon="mdi:format-quote-open" className="w-5 h-5" />
      </button>

      <button
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
        disabled={!editorState.canCodeBlock}
        className={`p-1 rounded ${editorState.isCodeBlock ? 'bg-gray-200' : 'hover:bg-gray-100'} ${!editorState.canCodeBlock ? 'opacity-50 cursor-not-allowed' : ''}`}
      >
        <Icon icon="mdi:code-tags" className="w-5 h-5" />
      </button>

      {/* Image */}
      <button
        onClick={addImage}
        className="p-1 rounded hover:bg-gray-100"
      >
        <Icon icon="mdi-light:image" className="w-5 h-5" />
      </button>

      {/* Link */}
      <button
        onClick={insertLink}
        className="p-1 rounded hover:bg-gray-100"
      >
        <Icon icon="mdi:link" className="w-5 h-5" />
      </button>

      {/* Alignment */}
      <AlignDropdown 
        onChange={(align) => editor.chain().focus().setTextAlign(align).run()} 
      />
    </div>
  );
}

export default function TextEditor({ value, onChange }: Props) {
const cleanHTML = (html: string) => {
  let output = html.trim();

  output = output.replace(/\\n/g, "");

  output = output.replace(/<p>\s*<\/p>/g, "");

  output = output.replace(/<\/p><p>/g, "</p>\n<p>");
  return output
    .replace(/<p>\s*(<h[1-6][\s\S]*?>[\s\S]*?<\/h[1-6]>)\s*<\/p>/g, '$1')
    .replace(/<p>\s*(<ul[\s\S]*?>[\s\S]*?<\/ul>)\s*<\/p>/g, '$1')
    .replace(/<p>\s*(<ol[\s\S]*?>[\s\S]*?<\/ol>)\s*<\/p>/g, '$1');
};

const debouncedOnChange = React.useMemo(
  () => debounce((html: string) => onChange?.(html), 10000),
  [onChange]
);
useEffect(()=>{
  return () => {
    debouncedOnChange.cancel();
  };
}, [debouncedOnChange]);

  const editor = useEditor({
    extensions,
    content: value,
    onUpdate: ({ editor }) => {
      const html = cleanHTML(editor.getHTML());
      debouncedOnChange(html)
    },
    shouldRerenderOnTransaction:false,
    editorProps: {
      attributes: {
        class: 'tiptap-editor focus:outline-none min-h-[150px] p-2',
      },
    },
  });

  if (!editor) {
    return (
      <div className="border border-gray-200 rounded-lg shadow-sm bg-white px-3 py-1 min-h-[210px]">
        <div className="h-[180px] flex items-center justify-center text-gray-400">
          Loading editor...
        </div>
      </div>
    );
  }

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm bg-white px-3 py-1 min-h-[210px]">
      <Toolbar editor={editor} />
      
      <div className="h-[210px] overflow-auto">
        <EditorContent editor={editor} />
      </div>
    </div>
  );
}