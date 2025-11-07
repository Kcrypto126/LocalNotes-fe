import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import Strike from "@tiptap/extension-strike";
import Link from "@tiptap/extension-link";
import Heading, { type Level } from "@tiptap/extension-heading";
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

interface Props {
  value: string;
  onChange: (content: string) => void;
}

export default function TextEditor({ value, onChange }: Props) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      Strike,
      Link,
      Heading.configure({ levels: [1, 2, 3] }),
      Blockquote,
      CodeBlock,
      BulletList,
      OrderedList,
      ListItem,
      TextStyle,
      Color,
      Image,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
    ],
    content: value || "<p>Start typing...</p>",
    onBlur: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt("Enter image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setColor = (color: string) => {
    editor.chain().focus().setColor(color).run();
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm bg-white px-3 py-1 min-h-[70px]">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center p-2 space-x-4">
        {/* Undo / Redo */}
        <button onClick={() => editor.chain().focus().undo().run()}>
          <Icon icon="qlementine-icons:undo-16" />
        </button>
        <button onClick={() => editor.chain().focus().redo().run()}>
          <Icon icon="qlementine-icons:redo-16" />
        </button>

        {/* Headings */}
        <select
          onChange={(e) => {
            const level = Number(e.target.value);
            if (level === 0) editor.chain().focus().setParagraph().run();
            else editor.chain().focus().toggleHeading({ level: level as Level }).run();
          }}
          defaultValue="0"
          className="px-3 py-1"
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
          <button onClick={() => editor.chain().focus().toggleBold().run()}>
          <Icon icon="material-symbols-light:format-bold" className="w-6 h-6" />
        </button>
        <button onClick={() => editor.chain().focus().toggleItalic().run()}>
          <Icon icon="ant-design:italic-outlined" className="w-5 h-5" />
        </button>
        <button onClick={() => editor.chain().focus().toggleUnderline().run()}>
          <Icon icon="ph:text-underline-bold" className="w-5 h-5" />
        </button>
        <button onClick={() => editor.chain().focus().toggleStrike().run()}>
          <Icon icon="carbon:text-strikethrough" className="w-5 h-5" />
        </button>
        <button onClick={() => editor.chain().focus().unsetAllMarks().clearNodes().run()}>
          <Icon icon="carbon:text-clear-format" className="w-5 h-5" />
        </button>
        </div>

        {/* Lists */}
        <button onClick={() => editor.chain().focus().toggleBulletList().run()}>
          <Icon icon="carbon:list-bulleted" className="w-5 h-5" />
        </button>
        <button onClick={() => editor.chain().focus().toggleOrderedList().run()}>
          <Icon icon="carbon:list-numbered" className="w-5 h-5" />
        </button>

        {/* Quote & Code */}
        <button onClick={() => editor.chain().focus().toggleBlockquote().run()}>
          <Icon icon="mdi:format-quote-open" className="w-5 h-5" />
        </button>
        <button onClick={() => editor.chain().focus().toggleCodeBlock().run()}>
          <Icon icon="mdi:code-tags" className="w-5 h-5" />
        </button>

        {/* Image */}
        <button onClick={addImage}>
          <Icon icon="mdi-light:image" className="w-5 h-5" />
        </button>

        {/* Alignment Dropdown */}
        <AlignDropdown onChange={(align) => editor.chain().focus().setTextAlign(align).run()} />
        
      </div>

      {/* Editor */}
      <div className="border-none outline-none focus:outline-none focus:border-none">
        <EditorContent editor={editor}  />
      </div>
    </div>
  );
}
