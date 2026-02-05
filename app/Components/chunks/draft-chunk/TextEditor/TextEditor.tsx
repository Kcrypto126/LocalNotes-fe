import React from "react";
import {
  Tiptap,
  useEditor,
  useEditorState,
} from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TextStyle } from "@tiptap/extension-text-style";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import Toolbar from "./Toolbar";

interface Props {
  value?: string;
  onChange?: (content: string) => void;
}

const extensions = [
  StarterKit,
  TextStyle,
  Image.configure({ inline: true }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
];

export default function TextEditor({ value, onChange }: Props) {
  console.count("Editor-render");

  const cleanHTML = (html: string) => {
    let output = html.trim();

    output = output.replace(/\\n/g, "");
    output = output.replace(/<p>\s*<\/p>/g, "");
    output = output.replace(/<\/p><p>/g, "</p>\n<p>");

    return output
      .replace(/<p>\s*(<h[1-6][\s\S]*?>[\s\S]*?<\/h[1-6]>)\s*<\/p>/g, "$1")
      .replace(/<p>\s*(<ul[\s\S]*?>[\s\S]*?<\/ul>)\s*<\/p>/g, "$1")
      .replace(/<p>\s*(<ol[\s\S]*?>[\s\S]*?<\/ol>)\s*<\/p>/g, "$1");
  };

  const editor = useEditor({
    extensions,
    content: value,
    shouldRerenderOnTransaction: false,
    editorProps: {
      attributes: {
        class: "tiptap-editor focus:outline-none min-h-[150px] p-2",
      },
    },
  });

  // // ✅ Reactive editor state (no rerenders)
  // const { isEmpty } = useEditorState(
  //   editor,
  //   (ctx) => ({
  //     isEmpty: ctx.editor?.isEmpty ?? true,
  //   })
  // );
  const handleSave = () => {
    if (!editor || editor.isEmpty) return;

    const html = cleanHTML(editor.getHTML());
    onChange?.(html);
  };

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm bg-white px-3 py-2 min-h-[210px]">
      <Tiptap instance={editor}>
        <Toolbar />

        <div className="h-[210px] overflow-auto">
          <Tiptap.Content />
        </div>

        {/* --- Save Button --- */}
        <div className="flex justify-end mt-3">
          <button
            type="button"
            onClick={handleSave}
            disabled={editor.isEmpty}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                editor.isEmpty
                  ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                  : "bg-orange-500 text-white hover:bg-orange-600"
              }`}
          >
            Save
          </button>
        </div>
      </Tiptap>
    </div>
  );
}
