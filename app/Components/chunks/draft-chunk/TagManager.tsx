import { useState } from "react";
import { Icon } from "@iconify/react";
import { useListStore } from "~/stores/listStore";
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  useSortable,
  arrayMove,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { useDraft } from "./useDraft";
import getColor from "~/utils/helpers/ui-helpers";
interface Tag {
  id:number;
  business: string;
  tags: [];
  new_tags: string[];
  description: string;
}

import { useRef } from "react";

interface SortableTagProps {
  tag: Tag;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  businessName?:string;
}

const SortableTag = ({ tag, onEdit, onDelete, businessName }: SortableTagProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: tag.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  // 🎨 Color palette


  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="flex items-center gap-3 p-3 bg-white rounded-lg border border-gray-200 hover:shadow-sm transition-shadow cursor-grab active:cursor-grabbing"
    >
      <div className="flex flex-col gap-0.5 text-gray-400">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-1 h-1 bg-gray-400 rounded-full" />
        ))}
      </div>

      <div className="font-medium text-gray-900 w-32">{businessName}</div>
      <div className="flex items-center gap-2 flex-wrap">
        {tag.new_tags.length > 0 ? (
          tag.new_tags.map((innerTag, index) => (
            <div
              key={index}
              className={`px-3 py-1 rounded-md text-xs border ${getColor(innerTag)}`}
            >
              {innerTag}
            </div>
          ))
        ) : (
          <span className="text-gray-400 text-sm">No inner tags</span>
        )}
      </div>

      {/* Description */}
      <div className="flex-1 text-gray-600 text-sm truncate">
        {tag.description || "---"}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => onEdit(tag.id)}
          onPointerDown={(e) => e.stopPropagation()}
          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        >
          <Icon icon="mdi:pencil" className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(tag.id)}
          onPointerDown={(e) => e.stopPropagation()}
          className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors"
        >
          <Icon icon="mdi:delete" className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default function TagManager() {
  const { stepOneData, setItems } = useListStore();
  const items = stepOneData?.items ?? [];

  const [isCreating, setIsCreating] = useState(false);
  const [nameInput, setNameInput] = useState("");
  const [innerTagInput, setInnerTagInput] = useState("");
  const [innerTags, setInnerTags] = useState<string[]>([]);
  const [notesInput, setNotesInput] = useState("");
  const [editingTagId, setEditingTagId] = useState<number | null>(null);
  const h = useDraft()
  const selectedBusinessId = h.business?.find(
      (b: any) => b.name === nameInput
    );
const getBusinessName = (businessId?: string) => {
  if (!businessId || !h.business) return "";
  const business = h.business?.find((b: any) => b.id === businessId);
  return business?.name || "";
};
  const sensors = useSensors(useSensor(PointerSensor));
  console.log(h.business)

  const handleAddInnerTag = () => {
    if (innerTagInput.trim() && !innerTags.includes(innerTagInput.trim())) {
      setInnerTags([...innerTags, innerTagInput.trim()]);
      setInnerTagInput("");
    }
  };

  const handleInnerTagKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddInnerTag();
    }
  };

  const handleRemoveInnerTag = (tagToRemove: string) => {
    setInnerTags(innerTags.filter((tag) => tag !== tagToRemove));
  };

  const handleCreateTag = () => {
    if (!nameInput.trim()) return;

    const newTag: Tag = {
      id: Date.now(),
      business: selectedBusinessId ? selectedBusinessId.id : "",
      new_tags: innerTags,
      description: notesInput.trim(),
      tags:[]
    };

    setItems([...items, newTag]);

    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setIsCreating(false);
  };

  const handleDeleteTag = (tagId: number) => {
    const updatedTags = items.filter((tag) => tag.id !== tagId);
    setItems(updatedTags);
  };

  const handleEditTag = (tagId: number) => {
    const tagToEdit = items.find((tag) => tag.id === tagId);
    if (tagToEdit) {
      setNameInput(tagToEdit.business);
      setInnerTags(tagToEdit.new_tags);
      setNotesInput(tagToEdit.description);
      setEditingTagId(tagId);
      setIsCreating(true);
    }
  };

  const handleUpdateTag = () => {
    if (!nameInput.trim() || editingTagId === null) return;

    const updatedTags = items.map((tag) =>
      tag.id === editingTagId
        ? { ...tag, name: nameInput.trim(), new_tags: innerTags, description: notesInput.trim() }
        : tag
    );

    setItems(updatedTags);
    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setIsCreating(false);
    setEditingTagId(null);
  };

  const handleCancel = () => {
    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setIsCreating(false);
    setEditingTagId(null);
  };

  // 🔹 Handle drag end
  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((t) => t.id === active.id);
    const newIndex = items.findIndex((t) => t.id === over.id);

    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);
  };

  return (
    <div className="space-y-4">
      {isCreating && (
        <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg border border-gray-200 flex-wrap">
          {/* <input
            type="text"
            placeholder="Name"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-48"
          /> */}
          <select value={nameInput} onChange={(e)=> {setNameInput(e.target.value)}} name="" id="" className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500 w-48">
           <option value="">Select a business...</option>
            {h?.business?.map((business: any) => (
              <option key={business.id} value={business.name}>
                {business.name}
              </option>
            ))}
          </select>
          <div className="relative flex items-center max-w-[300px] flex-shrink-0">
            <div className="flex items-center gap-2 pr-2 overflow-x-auto">
              {innerTags.map((tag, index) => (
                <div
                  key={index}
                  className="px-3 py-1 rounded-md text-xs border bg-gray-100 flex items-center gap-1 text-nowrap"
                >
                  <span>{tag}</span>
                  <Icon
                    icon="mdi:close"
                    className="w-3 h-3 cursor-pointer"
                    onClick={() => handleRemoveInnerTag(tag)}
                  />
                </div>
              ))}
            </div>
            <input
              type="text"
              placeholder="Add inner tags..."
              value={innerTagInput}
              onChange={(e) => setInnerTagInput(e.target.value)}
              onBlur={handleAddInnerTag}
              onKeyDown={handleInnerTagKeyDown}
              className="px-4 py-2 border-2 rounded-md min-w-[150px]"
            />
          </div>

          <input
            type="text"
            placeholder="Input quick notes (max 150 chars)"
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            maxLength={150}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          <button
            onClick={editingTagId ? handleUpdateTag : handleCreateTag}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors"
            disabled={!nameInput.trim()}
          >
            <Icon icon="mdi:check" className="w-5 h-5" />
          </button>
          <button
            onClick={handleCancel}
            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <Icon icon="mdi:close" className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* 🔹 Sortable List */}
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        autoScroll={false}
      >
        <SortableContext
          items={items.map((t) => t.id)}
          strategy={verticalListSortingStrategy}
        >
          <div className="space-y-2">
            {items.map((tag) => (
              <SortableTag
                key={tag.id}
                tag={tag}
                onEdit={handleEditTag}
                onDelete={handleDeleteTag}
                businessName={getBusinessName(tag.business)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
            {!isCreating && (
         <button
              type="button"
              onClick={() => setIsCreating(true)}
              className="flex items-center gap-2 text-base font-medium text-[#0A86CD] px-6 bg-white rounded-xl py-3 shadow-xl mt-3"
            >
              <Icon icon="mdi:plus" className="w-4 h-4" />
              Create New Tag
            </button>
      )}
      {items.length === 0 && !isCreating && (
        <div className="text-center py-8 text-gray-500">
          No tags created yet. Click "Create Tag" to add one.
        </div>
      )}
    </div>
  );
}
