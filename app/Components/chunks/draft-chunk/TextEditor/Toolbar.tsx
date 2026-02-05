import React from "react"
import { useCurrentEditor, useTiptap } from "@tiptap/react"
import AlignDropdown from "../AlignDropdown"

import {
  UndoRedoButtons,
  BoldButton,
  ItalicButton,
  UnderlineButton,
  StrikeButton,
  ClearFormattingButton,
  BulletListButton,
  OrderedListButton,
  BlockquoteButton,
  CodeBlockButton,
} from "./ToolbarButtons"

const Toolbar = React.memo(() => {
  console.count("Toolbar-render")

  const { editor } = useCurrentEditor()
  const { isReady } = useTiptap()

  type Level = 1 | 2 | 3 | 4 | 5 | 6

  if (!isReady || !editor) return null

  const addImage = () => {
    const url = window.prompt("Enter image URL")
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }

  const insertLink = () => {
    const url = window.prompt("Enter URL")
    if (url) {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }

  const setColor = (color: string) => {
    editor.chain().focus().setColor(color).run()
  }

  return (
    <div className="flex flex-wrap items-center p-2 gap-x-2">
      {/* Undo / Redo */}
      <UndoRedoButtons />

      {/* Headings */}
      <select
        defaultValue="0"
        className="px-3 py-1 border border-gray-300 rounded"
        onChange={(e) => {
          const raw = Number(e.target.value)
          const level = raw as Level

          if (raw === 0) {
            editor.chain().focus().setParagraph().run()
          } else {
            editor.chain().focus().toggleHeading({ level }).run()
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
      <div className="flex items-center gap-x-1">
        <BoldButton />
        <ItalicButton />
        <UnderlineButton />
        <StrikeButton />
        <ClearFormattingButton />
      </div>

      {/* Lists */}
      <BulletListButton />
      <OrderedListButton />

      {/* Quote & Code */}
      <BlockquoteButton />
      <CodeBlockButton />

      {/* Image */}
      <button onClick={addImage} className="p-1 rounded hover:bg-gray-100">
        <span className="sr-only">Insert image</span>
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M21 19V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2M8.5 13.5l2.5 3l3.5-4.5l4.5 6H5l3.5-4.5Z"
          />
        </svg>
      </button>

      {/* Link */}
      <button onClick={insertLink} className="p-1 rounded hover:bg-gray-100">
        <span className="sr-only">Insert link</span>
        <svg width="20" height="20" viewBox="0 0 24 24">
          <path
            fill="currentColor"
            d="M10.59 13.41a1.996 1.996 0 0 1 0-2.82l3.18-3.18a2 2 0 0 1 2.82 2.82l-1.59 1.59l1.41 1.41l1.59-1.59a4 4 0 0 0-5.66-5.66l-3.18 3.18a4 4 0 0 0 0 5.66l.71.71l1.41-1.41z"
          />
        </svg>
      </button>

      {/* Alignment */}
      <AlignDropdown
        onChange={(align) =>
          editor.chain().focus().setTextAlign(align).run()
        }
      />
    </div>
  )
})

export default Toolbar
