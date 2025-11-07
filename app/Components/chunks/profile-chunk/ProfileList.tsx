import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import ListCard from '~/Components/UI/ListCard';
import CardGrid from '~/Components/UI/CardGrid';
import useProfile from './useProfileList';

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

type TabType = 'my-lists' | 'saved' | 'collaborative' | 'contributed' | 'recent' | 'shared-with-me';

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
    { id: 'saved', label: 'Saved Lists', icon: 'ph:list-bullets' },
    { id: 'collaborative', label: 'Collaborative Lists', icon: 'ph:users-three-fill' },
    { id: 'contributed', label: 'Contributed Lists', icon: 'ph:list-checks' },
    { id: 'recent', label: 'Recent Activity Feed', icon: 'ph:television-simple-fill' },
    { id: 'shared-with-me', label: 'Shared With Me', icon: 'ph:share-network-fill' },
  ];

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    console.log('Active tab:', tabId);
  };

  const { list, isLoading, error } = useProfile({ category: activeTab });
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

  return (
    <div className="bg-white p-4 pb-8">
      <div>
        {/* Tabs Section - Always Visible */}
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

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
              <p className="text-gray-500">Loading Lists...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {error && !isLoading && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <Icon icon="mdi:alert-circle" className="w-16 h-16 text-red-500" />
              <p className="text-red-500 font-medium">Error loading Lists</p>
              <button 
                onClick={() => window.location.reload()} 
                className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {!isLoading && !error && (!list || list.length === 0) && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <Icon icon="ph:folder-open" className="w-16 h-16 text-gray-300" />
              <p className="text-gray-500 font-medium">No Lists found</p>
              <p className="text-gray-400 text-sm">
                {activeTab === 'my-lists' 
                  ? 'Create your first list to get started' 
                  : `No ${tabs.find(t => t.id === activeTab)?.label.toLowerCase()} available`
                }
              </p>
            </div>
          </div>
        )}

        {/* Filters and Controls - Only show when there are lists */}
        {!isLoading && !error && list && list.length > 0 && (
          <>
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
                />
              ))}
            </CardGrid>
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileList;
