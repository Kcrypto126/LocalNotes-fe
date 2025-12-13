import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import ListCard from '~/Components/UI/ListCard';
import CardGrid from '~/Components/UI/CardGrid';
import useEngagement from './useEngagementCard';
import listService from '~/http/list-api/list.service';

// Dropdown Component
interface DropdownProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  options?: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, icon }) => {
  return (
    <div className="relative">
      <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
        {icon}
        <span>{value}</span>
        <Icon icon="lucide:chevron-down" className="w-4 h-4" /> {/* Replaced ChevronDown */}
      </button>
    </div>
  );
};


const MyFavoritesDashboard: React.FC = () => {

  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [pinnedLoading, setPinnedLoading] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(['1', '2', '3']);
  const {list, isLoading, error} = useEngagement()
    console.log('list data:', list);
  console.log('list length:', list?.length);
  console.log('list type:', typeof list);
const toggleFavorite = async (card: any) => {
  const { id, isPinned } = card;
  setPinnedLoading(id); 

  try {
    if (isPinned) {
      await listService.unpinLists(id);
    } else {
      await listService.pinLists(id);
    }

    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  } catch (err) {
    console.error(`Failed to toggle pin for list ${id}:`, err);
  } finally {
    setPinnedLoading(null); // End loading
  }
};

if (isLoading) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-500">Loading favorites...</div>
        </div>
      </div>
    );
  }

  // Add error state
  if (error) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-red-500">Error loading favorites</div>
        </div>
      </div>
    );
  }
   if (!list || list.length === 0) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-500">No favorites found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-4 pb-8 rounded-xl mt-6">
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg lg:text-2xl font-bold text-gray-900 mb-1">My Favorites</h1>
            <p className="text-gray-600 text-sm lg:text-base max-md:w-4/5">All the lists you've created are available here</p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-nowrap text-white text-sm lg:text-base px-3 py-1 lg:px-6 lg:py-2 rounded-lg font-medium">
            View All
          </button>
        </div>

        {/* Filters and Controls */}
        <div className="flex items-center justify-between mb-8 overflow-x-scroll no-scrollbar">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Filter by:</span>
            <Dropdown
              label="Category"
              value="Category"
              icon={<Icon icon="ph:grid-three" className="w-4 h-4" />} 
            />
            <Dropdown
              label="Location"
              value="Location"
              icon={<Icon icon="ph:map-pin-fill" className="w-4 h-4" />} 
            />
            <Dropdown
              label="Status"
              value="Status"
              icon={<div className="w-4 h-4 rounded-full bg-gray-300" />}
            />
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <Dropdown
              label="Sort"
              value="Top Engaged List"
              icon={<div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center">
                <span className="text-xs">📊</span>
              </div>}
            />
            
            <div className="flex items-center space-x-1 ml-4 border rounded-md border-gray-200">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-3 ${viewMode === 'grid' ? 'bg-light' : ''}`}
              >
                <Icon icon="ph:kanban-light" className="w-5 h-5" /> 
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-3 ${viewMode === 'list' ? 'bg-light' : ''}`}
              >
                <Icon icon="ph:list-bullets" className="w-5 h-5" /> 
              </button>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <CardGrid columns={3} gap={6} viewMode={viewMode}>
          {list?.map((card) => (
            <ListCard
              key={card.id}
              title={card.name}
              id={card.id}
              published_at={card.published_at}
              description={card.notes}
              reactions={card.likes}
              saves={card.saves}
              shares={card.shared_with.length}
              is_pinned={card.isPinned}
              location={card.location}
              is_liked={card.is_liked}
              is_saved={card.is_saved}
              account={card.account}
              category={card.category}
              isLoading={pinnedLoading === card.id}
              is_followed={card.account_is_followed}
            />
          ))}
        </CardGrid>
      </div>
    </div>
  );
};

export default MyFavoritesDashboard;