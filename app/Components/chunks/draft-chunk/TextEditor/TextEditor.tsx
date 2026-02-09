import React, { useMemo, useRef, useReducer } from "react";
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
import { debounce } from "lodash";

interface Props {
  value?: string;
  onChange?: (content: string) => void;
}

type SaveStatus = "idle" | "saving" | "saved";

const extensions = [
  StarterKit,
  TextStyle,
  Image.configure({ inline: true }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
];

export default function TextEditor({ value, onChange }: Props) {
  const lastSavedRef = useRef(value ?? "");
  const isDirtyRef = useRef(false);
  const saveStatusRef = useRef<SaveStatus>("idle");

  // Forces UI update only when we explicitly want it
  const [, forceRender] = useReducer(x => x + 1, 0);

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

  const autoSave = useMemo(
    () =>
      debounce((editor) => {
        if (!isDirtyRef.current) return;

        const html = cleanHTML(editor.getHTML());

        lastSavedRef.current = html;
        isDirtyRef.current = false;

        saveStatusRef.current = "saved";
        forceRender();

        onChange?.(html);
      }, 1200),
    [onChange]
  );

  const editor = useEditor({
    extensions,
    content: value,
    shouldRerenderOnTransaction: false,
    immediatelyRender: true,
    onUpdate: ({ editor }) => {
      const html = editor.getHTML();
      const isDirty = html !== lastSavedRef.current;

      if (isDirty) {
        isDirtyRef.current = true;

        if (saveStatusRef.current !== "saving") {
          saveStatusRef.current = "saving";
          forceRender();
        }

        autoSave(editor);
      }
    },
    editorProps: {
      attributes: {
        class: "tiptap-editor focus:outline-none min-h-[150px] p-2",
      },
    },
  });

  const { canSave } = useEditorState({
    editor,
    selector: (ctx) => ({
      canSave:
        !!ctx.editor &&
        !ctx.editor.isEmpty &&
        isDirtyRef.current,
    }),
  });

  const handleSave = () => {
    if (!editor || !canSave) return;

    const html = cleanHTML(editor.getHTML());

    lastSavedRef.current = html;
    isDirtyRef.current = false;

    saveStatusRef.current = "saved";
    forceRender();

    onChange?.(html);
  };

  const statusLabel = {
    idle: "",
    saving: "Saving…",
    saved: "Saved ✓",
  }[saveStatusRef.current];

  return (
    <div className="border border-gray-200 rounded-lg shadow-sm bg-white px-3 py-2 min-h-[210px]">
      <Tiptap instance={editor}>
        <Toolbar />

        <div className="h-[210px] overflow-auto">
          <Tiptap.Content />
        </div>

        <div className="flex items-center justify-between mt-3">
          {/* --- Save Status --- */}
          <span className="text-xs text-gray-500">
            {statusLabel}
          </span>


          <button
            type="button"
            onClick={handleSave}
            disabled={!canSave}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition
              ${
                !canSave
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
