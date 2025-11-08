import { Icon } from '@iconify/react';
import type { Tag, Location } from '~/http/home-api/type';

// Reusable Card Component
interface CardProps {
  id: string;
  title: string;
  published_at: string;
  description: string;
  reactions: number;
  saves: number;
  shares: number;
  items: Tag[];
  location:Location;
  category:string;
  icon?: string;
  iconBg?: string;
  is_pinned?: boolean;
  onToggleFavorite?: (id: string) => void;
  isLoading?:any;
}

const ListCard: React.FC<CardProps> = ({
  id,
  title,
  published_at,
  description,
  reactions,
  saves,
  shares,
  items,
  isLoading,
  // icon,
  // iconBg,
  is_pinned,
  location,
  category,
  onToggleFavorite
}) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          {/* <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${iconBg}`}>
            <span className="text-2xl">{icon}</span>
          </div> */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
            <div className="flex items-center text-gray-500 text-sm">
              <Icon icon="lucide:eye" className="mr-1 w-4 h-4" /> {/* Replaced 👁 with Iconify icon */}
              <span>{published_at}</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => onToggleFavorite?.(id)}
          className={`p-1 rounded ${is_pinned ? 'text-red-500' : 'text-gray-400'}`}
        >
          {is_pinned ? (
            <Icon icon="ph:push-pin-fill" className="w-5 h-5 text-primary" />
          ) : (
            <Icon icon="ph:push-pin-light" className="w-5 h-5 text-gray-500" />
          )}
        </button>
      </div>

      {/* Description */}
        <span
        className='w-full h-fit bg-red-500 text-gray-600 text-sm mb-4 max-h-[75px] text-ellipsis'
        dangerouslySetInnerHTML={{__html:description}}
        >

        </span>
        <button className="text-blue-500 hover:underline">See more...</button>

      <div className='border-b-1 border-gray-200 w-full my-2'></div>
      <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
        <div className="flex items-center space-x-1">
            <span className='flex items-center'>          
                <Icon icon="ph:thumbs-up-fill" className="text-blue-500 w-4 h-4" /> 
                <Icon icon="mdi:heart" width="16" height="16"  style={{color: "#FF5454"}} className='-ml-2'/></span>
          <span>{reactions} reaction</span>
        </div>
        <div className="flex items-center space-x-1">
          <Icon icon="ph:bookmark-fill" className="w-4 h-4" /> {/* Replaced Bookmark from lucide-react */}
          <span>{saves} saved</span>
        </div>
        <div className="ml-auto">
          <span>{shares} shares</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
          <span
            className={`px-3 py-1 rounded-full text-xs font-medium
          `}
          >
           Personality Colour
          </span>
         <span className="px-2 py-1 rounded text-xs text-gray-500 flex items-center bg-gray-2 00">
         {category}
        </span>
         <span className="px-2 py-1 rounded text-xs text-gray-500 flex items-center bg-gray-2 00">
          {items.length} Notes
        </span>
        <span className="px-2 py-1 rounded text-xs text-gray-500 flex items-center bg-gray-2 00">
          <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-1" /> {/* Replaced MapPin from lucide-react */}
          {location.country}
        </span>
      </div>
    </div>
  );
};

export default ListCard;