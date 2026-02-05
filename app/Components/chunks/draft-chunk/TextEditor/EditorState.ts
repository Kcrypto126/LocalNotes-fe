import type { Editor } from "@tiptap/core"
import type { EditorStateSnapshot } from "@tiptap/react"

/* ---------------- History ---------------- */

export const undoRedoSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  canUndo: ctx.editor?.can().chain().undo().run() ?? false,
  canRedo: ctx.editor?.can().chain().redo().run() ?? false,
})

/* ---------------- Text marks ---------------- */

export const boldSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isBold: ctx.editor?.isActive("bold") ?? false,
  canBold: ctx.editor?.can().chain().toggleBold().run() ?? false,
})

export const italicSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isItalic: ctx.editor?.isActive("italic") ?? false,
  canItalic: ctx.editor?.can().chain().toggleItalic().run() ?? false,
})

export const underlineSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isUnderline: ctx.editor?.isActive("underline") ?? false,
  canUnderline: ctx.editor?.can().chain().toggleUnderline().run() ?? false,
})

export const strikeSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isStrike: ctx.editor?.isActive("strike") ?? false,
  canStrike: ctx.editor?.can().chain().toggleStrike().run() ?? false,
})

export const clearMarksSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  canClearMarks: ctx.editor?.can().chain().unsetAllMarks().run() ?? false,
})

/* ---------------- Lists ---------------- */

export const bulletListSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isBulletList: ctx.editor?.isActive("bulletList") ?? false,
  canBulletList: ctx.editor?.can().chain().toggleBulletList().run() ?? false,
})

export const orderedListSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isOrderedList: ctx.editor?.isActive("orderedList") ?? false,
  canOrderedList: ctx.editor?.can().chain().toggleOrderedList().run() ?? false,
})

/* ---------------- Blocks ---------------- */

export const blockquoteSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isBlockquote: ctx.editor?.isActive("blockquote") ?? false,
  canBlockquote: ctx.editor?.can().chain().toggleBlockquote().run() ?? false,
})

export const codeBlockSelector = (ctx: EditorStateSnapshot<Editor>) => ({
  isCodeBlock: ctx.editor?.isActive("codeBlock") ?? false,
  canCodeBlock: ctx.editor?.can().chain().toggleCodeBlock().run() ?? false,
})
