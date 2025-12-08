import { Icon } from '@iconify/react';
import { type Tag, type Location } from '~/http/list-api/types';
import { useState } from 'react';
import listService from '~/http/list-api/list.service';
import { formatDate } from '~/utils/helpers/ui-helpers';

// Reusable Card Component
interface CardProps {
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
  onPinChange?: (id: string, newPinnedState: boolean) => void; // Optional callback for parent components
  isLoading?: any;
}

const ListCard: React.FC<CardProps> = ({
  id,
  title,
  published_at,
  description,
  reactions,
  saves,
  shares,
  isLoading,
  location,
  category,
  is_pinned = false,
  onPinChange
}) => {
  const [pinnedLoading, setPinnedLoading] = useState<string | null>(null);
  const [localPinnedState, setLocalPinnedState] = useState(is_pinned);
  const toggleFavorite = async (id: string) => {
    if (pinnedLoading) return; // Prevent multiple simultaneous requests
    
    setPinnedLoading(id);

    try {
      if (localPinnedState) {
        await listService.unpinLists(id);
      } else {
        await listService.pinLists(id);
      }

      // Update local state
      const newPinnedState = !localPinnedState;
      setLocalPinnedState(newPinnedState);

      // Notify parent component if callback provided
      onPinChange?.(id, newPinnedState);

    } catch (err) {
      console.error(`Failed to toggle pin for list ${id}:`, err);
      // Revert local state on error
      setLocalPinnedState(localPinnedState);
    } finally {
      setPinnedLoading(null);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
            <div className="flex items-center text-gray-500 text-sm">
              <Icon icon="lucide:eye" className="mr-1 w-4 h-4" />
              <span>{formatDate(published_at)}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => toggleFavorite(id)}
          disabled={pinnedLoading === id}
          className={`p-1 rounded transition-colors ${
            localPinnedState 
              ? 'text-red-500 hover:text-red-600' 
              : 'text-gray-400 hover:text-gray-600'
          } ${pinnedLoading === id ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {pinnedLoading === id ? (
            <Icon icon="svg-spinners:ring-resize" className="w-5 h-5" />
          ) : localPinnedState ? (
            <Icon icon="ph:push-pin-fill" className="w-5 h-5 text-primary" />
          ) : (
            <Icon icon="ph:push-pin-light" className="w-5 h-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* Description */}
      <div className="mb-4">
        <div
          className="w-full h-fit text-gray-600 text-sm mb-2 max-h-[75px] overflow-hidden text-ellipsis line-clamp-2"
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <button className="text-blue-500 hover:underline text-sm">
          See more...
        </button>
      </div>

      <div className="border-b border-gray-200 w-full my-2"></div>
      
      {/* Stats */}
      <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
          <span className="flex items-center">          
            <Icon icon="ph:thumbs-up-fill" className="text-blue-500 w-4 h-4" /> 
            <Icon icon="mdi:heart" width="16" height="16" style={{ color: "#FF5454" }} className="-ml-2" />
          </span>
          <span>{reactions} reaction{reactions !== 1 ? 's' : ''}</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon icon="ph:bookmark-fill" className="w-4 h-4" />
          <span>{saves} saved</span>
        </div>
        <div className="ml-auto">
          <span>{shares} share{shares !== 1 ? 's' : ''}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        <span className="px-2 py-1 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
          <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-1" />
          {location.country}
        </span>
      </div>
    </div>
  );
};

export default ListCard;