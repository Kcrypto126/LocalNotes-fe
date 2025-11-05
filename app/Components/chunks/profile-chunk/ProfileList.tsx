import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import ListCard from '~/Components/UI/ListCard';
import CardGrid from '~/Components/UI/CardGrid';
import useEngagement from '../home-chunk/returning-user-chunk/Favourite-card-chunk/useEngagementCard';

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
        <Icon icon="lucide:chevron-down" className="w-4 h-4" />
      </button>
    </div>
  );
};

type TabType = 'my-lists' | 'saved-lists' | 'collaborative-lists' | 'contributed-lists' | 'recent-activity' | 'shared-with-me';

interface Tab {
  id: TabType;
  label: string;
  icon: string;
}

const ProfileList: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [favorites, setFavorites] = useState<string[]>(['1', '2', '3']);
  const [activeTab, setActiveTab] = useState<TabType>('my-lists');

  const tabs: Tab[] = [
    { id: 'my-lists', label: 'My Lists', icon: 'ph:kanban-fill' },
    { id: 'saved-lists', label: 'Saved Lists', icon: 'ph:list-bullets' },
    { id: 'collaborative-lists', label: 'Collaborative Lists', icon: 'ph:users-three-fill' },
    { id: 'contributed-lists', label: 'Contributed Lists', icon: 'ph:list-checks' },
    { id: 'recent-activity', label: 'Recent Activity Feed', icon: 'ph:television-simple-fill' },
    { id: 'shared-with-me', label: 'Shared With Me', icon: 'ph:share-network-fill' },
  ];

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    // Here you can trigger API calls or other actions based on the active tab
    console.log('Active tab:', tabId);
  };

    const {list, isLoading, error} = useEngagement()
    console.log('list data:', list);
  console.log('list length:', list?.length);
  console.log('list type:', typeof list);
  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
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
    <div className="bg-white p-4 pb-8">
      <div>
        {/* Tabs Section */}
        <div className="border-b border-gray-200 mb-6">
          <div className="flex items-center gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap
                  border-b-2 transition-colors
                  ${activeTab === tab.id
                    ? 'border-orange-500 text-orange-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                  }
                `}
              >
                <Icon icon={tab.icon} className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="flex items-center justify-between mb-8">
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
        <CardGrid columns={3} gap={6}>
          {list.map((card) => (
            <ListCard
               key={card.id}
              title={card.name}
              id={card.id}
              published_at={card.published_at}
              description={card.notes}
              reactions={card.likes}
              saves={card.saves}
              shares={card.shared_with.length}
              items={card.items}
              is_pinned={card.isPinned}
              onToggleFavorite={toggleFavorite}
              location={card.location}
              category={card.category}
              // onToggleFavorite={toggleFavorite}
            />
          ))}
        </CardGrid>
      </div>
    </div>
  );
};

export default ProfileList;