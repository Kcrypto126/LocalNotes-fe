import { Icon } from "@iconify/react";
import { type Location, type Item } from "~/http/list-api/types";
import { useState, useEffect, useRef } from "react";
import listService from "~/http/list-api/list.service";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useListStore } from "~/stores/listStore";


interface  DraftCardProps {
  id: string;
  title: string;
  published_at: string;
  description: string;
  reactions: number;
  saves: number;
  shares: number;
  location: Location;
  category: string;
  is_pinned?: boolean;
  onPinChange?: (id: string, newPinnedState: boolean) => void;
  isLoading?: any;
  is_saved: boolean;
  is_liked: boolean;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  personality_color: {
    [color: string]: number;
  };
  is_followed: boolean;
  tags?: Item[];
}

const DraftCard: React.FC<DraftCardProps> = ({
  id,
  title,
  published_at,
  description,
  location,
  category,
  personality_color,
  tags,
}) => {
  const [showOptions, setShowOptions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = async () => {
    if (isDeleting) return;
    
    const confirmDelete = window.confirm("Are you sure you want to delete this draft?");
    if (!confirmDelete) return;

    setIsDeleting(true);
    try {
      await listService.deleteList(id);
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete the list:", error);
      alert("An error occurred while deleting the draft.");
    } finally {
      setIsDeleting(false);
      setShowOptions(false);
    }
  };

const h = useListStore();

const handleEdit = () => {
  h.openEditForm(id); 
  console.log("This is the id",id)  
  setShowOptions(false);
};

  const gradientStops = Object.entries(personality_color).map(([color]) => color);
  const gradientStyle = {
    background: `linear-gradient(135deg, ${gradientStops.join(", ")})`,
  };

  return (
    <div className={`bg-white rounded-xl h-fit p-6 shadow-sm border border-gray-100 flex flex-col gap-y-4 transition-opacity ${isDeleting ? "opacity-50" : "opacity-100"}`}>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <span className="font-semibold text-xs uppercase tracking-wider text-gray-400">
            Draft • Saved {formatDate(published_at)}
          </span>
          <h3 className="font-bold text-gray-900 mt-1 text-xl">{title}</h3>
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setShowOptions(!showOptions)}
            disabled={isDeleting}
            className="p-1 hover:bg-gray-100 rounded-full transition-colors disabled:cursor-not-allowed"
          >
            {isDeleting ? (
              <Icon icon="svg-spinners:ring-resize" className="w-5 h-5 text-gray-400" />
            ) : (
              <Icon icon="ph:dots-three-outline-vertical-fill" className="w-5 h-5 text-gray-500" />
            )}
          </button>

          {showOptions && !isDeleting && (
            <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-1">
              <button
                onClick={handleEdit}
                className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
              >
                <Icon icon="ph:pencil-simple" className="w-4 h-4" />
                Edit
              </button>
              <button
                onClick={handleDelete}
                className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
              >
                <Icon icon="ph:trash" className="w-4 h-4" />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1">
        <div
          className="text-gray-600 text-sm mb-2 line-clamp-2 tiptap-editor"
          dangerouslySetInnerHTML={{ __html: description }}
        />
      </div>

      {/* Footer / Tags */}
      <div className="flex flex-wrap gap-2 pt-2 border-t border-gray-50">
        <span
          style={gradientStyle}
          className="rounded-md py-0.5 text-[10px] uppercase font-bold px-3 text-white"
        >
          Personality Color
        </span>
        <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-100 flex items-center">
          <Icon icon="ph:map-pin-fill" className="w-3 h-3 mr-1" />
          {location.country}
        </span>
        {category && (
          <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-100">
            {category}
          </span>
        )}
      </div>
    </div>
  );
};

export default DraftCard;