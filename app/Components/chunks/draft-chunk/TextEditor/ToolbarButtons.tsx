import { useCurrentEditor, useTiptapState } from "@tiptap/react"
import ToolbarButton from "~/Components/UI/ToolbarButton"

import {
  boldSelector,
  italicSelector,
  underlineSelector,
  strikeSelector,
  clearMarksSelector,
  bulletListSelector,
  orderedListSelector,
  blockquoteSelector,
  codeBlockSelector,
  undoRedoSelector,
} from "./EditorState"

/* ---------------- Text Formatting ---------------- */

export function BoldButton() {
  const { editor } = useCurrentEditor()
  const { isBold, canBold } = useTiptapState(boldSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="material-symbols-light:format-bold"
      active={isBold}
      disabled={!canBold}
      onClick={() => editor.chain().focus().toggleBold().run()}
    />
  )
}

export function ItalicButton() {
  const { editor } = useCurrentEditor()
  const { isItalic, canItalic } = useTiptapState(italicSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="ant-design:italic-outlined"
      active={isItalic}
      disabled={!canItalic}
      onClick={() => editor.chain().focus().toggleItalic().run()}
    />
  )
}

export function UnderlineButton() {
  const { editor } = useCurrentEditor()
  const { isUnderline, canUnderline } = useTiptapState(underlineSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="ph:text-underline-bold"
      active={isUnderline}
      disabled={!canUnderline}
      onClick={() => editor.chain().focus().toggleUnderline().run()}
    />
  )
}

export function StrikeButton() {
  const { editor } = useCurrentEditor()
  const { isStrike, canStrike } = useTiptapState(strikeSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="carbon:text-strikethrough"
      active={isStrike}
      disabled={!canStrike}
      onClick={() => editor.chain().focus().toggleStrike().run()}
    />
  )
}

export function ClearFormattingButton() {
  const { editor } = useCurrentEditor()
  const { canClearMarks } = useTiptapState(clearMarksSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="carbon:text-clear-format"
      disabled={!canClearMarks}
      onClick={() => editor.chain().focus().unsetAllMarks().run()}
    />
  )
}

/* ---------------- Lists ---------------- */

export function BulletListButton() {
  const { editor } = useCurrentEditor()
  const { isBulletList, canBulletList } =
    useTiptapState(bulletListSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="carbon:list-bulleted"
      active={isBulletList}
      disabled={!canBulletList}
      onClick={() => editor.chain().focus().toggleBulletList().run()}
    />
  )
}

export function OrderedListButton() {
  const { editor } = useCurrentEditor()
  const { isOrderedList, canOrderedList } =
    useTiptapState(orderedListSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="carbon:list-numbered"
      active={isOrderedList}
      disabled={!canOrderedList}
      onClick={() => editor.chain().focus().toggleOrderedList().run()}
    />
  )
}

/* ---------------- Block Elements ---------------- */

export function BlockquoteButton() {
  const { editor } = useCurrentEditor()
  const { isBlockquote, canBlockquote } =
    useTiptapState(blockquoteSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="mdi:format-quote-open"
      active={isBlockquote}
      disabled={!canBlockquote}
      onClick={() => editor.chain().focus().toggleBlockquote().run()}
    />
  )
}

export function CodeBlockButton() {
  const { editor } = useCurrentEditor()
  const { isCodeBlock, canCodeBlock } =
    useTiptapState(codeBlockSelector)
  if (!editor) return null

  return (
    <ToolbarButton
      icon="mdi:code-tags"
      active={isCodeBlock}
      disabled={!canCodeBlock}
      onClick={() => editor.chain().focus().toggleCodeBlock().run()}
    />
  )
}

/* ---------------- History ---------------- */

export function UndoRedoButtons() {
  const { editor } = useCurrentEditor()
  const { canUndo, canRedo } = useTiptapState(undoRedoSelector)
  if (!editor) return null

  return (
    <>
      <ToolbarButton
        icon="qlementine-icons:undo-16"
        disabled={!canUndo}
        onClick={() => editor.chain().focus().undo().run()}
      />
      <ToolbarButton
        icon="qlementine-icons:redo-16"
        disabled={!canRedo}
        onClick={() => editor.chain().focus().redo().run()}
      />
    </>
  )
}

/* ---------------- Optional grouped export ---------------- */

export const ToolbarButtons = {
  BoldButton,
  ItalicButton,
  UnderlineButton,
  StrikeButton,
  ClearFormattingButton,
  BulletListButton,
  OrderedListButton,
  BlockquoteButton,
  CodeBlockButton,
  UndoRedoButtons,
}
