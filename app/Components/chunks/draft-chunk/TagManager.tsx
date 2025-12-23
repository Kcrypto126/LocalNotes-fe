import { useCallback, useEffect, useState } from "react";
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
import { type BusinessItemDAO } from "~/http/business-api/types";
import { enqueueSnackbar } from "notistack";

interface Tag {
  id: number;
  business?: string;
  tags: [];
  new_tags: string[];
  description: string;
  unverified_business?: string;
}

import { useRef } from "react";
import { debounce } from "lodash";
import businessService from "~/http/business-api/business.service";

interface SortableTagProps {
  tag: Tag;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
  businessName?: string;
}

const SortableTag = ({ tag, onEdit, onDelete, businessName }: SortableTagProps) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: tag.id! });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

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

      <div className="font-medium text-gray-900 w-32">
        {businessName || tag.unverified_business || "---"}
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        {tag.new_tags.length > 0 ? (
          tag.new_tags.map((innerTag, index) => (
            <div
              key={index}
              className={`px-3 py-1 rounded-md text-xs border`}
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
          onClick={() => onEdit(tag.id!)}
          onPointerDown={(e) => e.stopPropagation()}
          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded transition-colors"
        >
          <Icon icon="mdi:pencil" className="w-4 h-4" />
        </button>
        <button
          onClick={() => onDelete(tag.id!)}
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

  const [nameInput, setNameInput] = useState("");
  const [innerTagInput, setInnerTagInput] = useState("");
  const [innerTags, setInnerTags] = useState<string[]>([]);
  const [notesInput, setNotesInput] = useState("");
  const [editingTagId, setEditingTagId] = useState<number | null>(null);
  const [searchResults, setSearchResults] = useState<BusinessItemDAO[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const [selectedBusiness, setSelectedBusiness] = useState<BusinessItemDAO | null>(null);
  
  const h = useDraft();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const sensors = useSensors(useSensor(PointerSensor));

  const getBusinessName = (businessId?: string) => {
    if (!businessId || !h.business) return "";
    const business = h.business?.find((b: any) => b.id === businessId);
    return business?.name || "";
  };

  // Search business function with debounce
  const searchBusiness = useCallback(
    debounce(async (query: string) => {
      if (!query.trim()) {
        setSearchResults([]);
        setShowSearchResults(false);
        setIsSearching(false);
        setSelectedBusiness(null);
        return;
      }

      try {
        setIsSearching(true);
        const response = await businessService.searchBusiness({ query });

        if (response?.data?.data) {
          setSearchResults(response?.data?.data);
          setShowSearchResults(true);
        } else {
          setSearchResults([]);
          setShowSearchResults(false);
        }
      } catch (error) {
        console.error("Error searching businesses:", error);
        setSearchResults([]);
        setShowSearchResults(false);
      } finally {
        setIsSearching(false);
      }
    }, 300),
    []
  );

  useEffect(() => {
    searchBusiness(nameInput);
  }, [nameInput, searchBusiness]);

  const handleBusinessSelect = (business: BusinessItemDAO) => {
    setSelectedBusiness(business);
    setNameInput(business.name);
    setShowSearchResults(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setNameInput(value);
    
    // Clear selected business when user starts typing again
    if (selectedBusiness && value !== selectedBusiness.name) {
      setSelectedBusiness(null);
    }
  };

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
  const validateForm = () => {
  if (!nameInput.trim()) {
    enqueueSnackbar("Business name is required", { variant: "error" });
    return false;
  }

  // if (!selectedBusiness?.id) {
  //   enqueueSnackbar("Please select a verified business from the list", {
  //     variant: "error",
  //   });
  //   return false;
  // }

  if (innerTags.length === 0) {
    enqueueSnackbar("Please add at least one inner tag", {
      variant: "error",
    });
    return false;
  }

  if (!notesInput.trim()) {
    enqueueSnackbar("Notes cannot be empty", { variant: "error" });
    return false;
  }

  return true;
};

  const handleCreateTag = () => {
    if(!validateForm()) return
    
    const newTag: Tag = {
      id:Date.now(),
      business: selectedBusiness ? selectedBusiness.id : "",
      new_tags: innerTags,
      description: notesInput.trim(),
      tags: [],
      ...(!selectedBusiness && { unverified_business: nameInput.trim() })
    };
    if(newTag.new_tags.length === 0){}

    setItems([...items, newTag]);

    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setSelectedBusiness(null);
  };

  const handleDeleteTag = (tagId: number) => {
    const updatedTags = items.filter((tag) => tag.id !== tagId);
    setItems(updatedTags);
  };

  const handleEditTag = (tagId: number) => {
    if(!validateForm) return
    const tagToEdit = items.find((tag) => tag.id === tagId);
    if (tagToEdit) {
      // If tag has a verified business
      if (tagToEdit.business) {
        const business = h.business?.find((b: any) => b.id === tagToEdit.business);
        if (business) {
          setNameInput(business.name);
          setSelectedBusiness(business as any);
        }
      } else if (tagToEdit.unverified_business) {
        // If tag has an unverified business
        setNameInput(tagToEdit.unverified_business);
        setSelectedBusiness(null);
      }
      
      setInnerTags(tagToEdit.new_tags);
      setNotesInput(tagToEdit.description);
      setEditingTagId(tagId);
    }
  };

  const handleUpdateTag = () => {
    if (!nameInput.trim() || editingTagId === null) return;

    const updatedTags = items.map((tag) =>
      tag.id === editingTagId
        ? {
            ...tag,
            business: selectedBusiness ? selectedBusiness.id : "",
            new_tags: innerTags,
            description: notesInput.trim(),
            ...(!selectedBusiness && { unverified_business: nameInput.trim() }),
            ...(selectedBusiness && { unverified_business: undefined })
          }
        : tag
    );

    setItems(updatedTags);
    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setSelectedBusiness(null);
    setEditingTagId(null);
  };

  const handleCancel = () => {
    setNameInput("");
    setInnerTags([]);
    setInnerTagInput("");
    setNotesInput("");
    setSelectedBusiness(null);
    setEditingTagId(null);
    setShowSearchResults(false);
  };

  // Handle drag end
  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = items.findIndex((t) => t.id === active.id);
    const newIndex = items.findIndex((t) => t.id === over.id);

    const reordered = arrayMove(items, oldIndex, newIndex);
    setItems(reordered);
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div className="space-y-4">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        autoScroll={false}
      >
        <SortableContext
          items={items.map((t) => t.id!)}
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

      {/* Create/Edit Form */}
      <div className="relative">
        <div className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg border border-gray-200 flex-wrap">
          {/* Business Input with Search */}
          <div className="relative w-48" ref={searchInputRef}>
            <input
              type="text"
              placeholder="Search business..."
              value={nameInput}
              onChange={handleInputChange}
              onFocus={() => {
                if (nameInput.trim() && searchResults.length > 0) {
                  setShowSearchResults(true);
                }
              }}
              required={true}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
            />
            
            {/* Search Results Dropdown */}
            {showSearchResults && searchResults.length > 0 && (
              <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                {isSearching ? (
                  <div className="px-4 py-2 text-sm text-gray-500">Searching...</div>
                ) : (
                  searchResults.map((business) => (
                    <div
                      key={business.id}
                      onClick={() => handleBusinessSelect(business)}
                      className="px-4 py-2 hover:bg-gray-100 cursor-pointer transition-colors"
                    >
                      <div className="font-medium">{business.name}</div>
                      <div className="text-xs text-gray-500">{business.contact_email || "No Contact Info"}</div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
          {/* Inner Tags */}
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
               required={true}
              className="px-4 py-2 border-2 rounded-md min-w-[150px]"
            />
          </div>

          {/* Notes */}
          <input
            type="text"
            placeholder="Input quick notes (max 60 chars)"
            value={notesInput}
            onChange={(e) => setNotesInput(e.target.value)}
            maxLength={60}
            required={true}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
          />

          {/* Action Buttons */}
          <button
            onClick={editingTagId ? handleUpdateTag : handleCreateTag}
            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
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

        {/* Selected Business Indicator */}
        {selectedBusiness && (
          <div className="mt-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm inline-flex items-center gap-2">
            <Icon icon="mdi:check-circle" className="w-4 h-4" />
            Verified business: {selectedBusiness.name}
          </div>
        )}
      </div>
    </div>
  );
}