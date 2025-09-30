import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import ListCard from '~/Components/UI/ListCard';
import CardGrid from '~/Components/UI/CardGrid';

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
  const [favorites, setFavorites] = useState<string[]>(['1', '2', '3']);

  const toggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const cardData = [
    {
      id: '1',
      title: 'List of good cafes in Paris',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🍽️',
      iconBg: 'bg-blue-100'
    },
    {
      id: '2',
      title: 'Famous tourist attractions',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🏛️',
      iconBg: 'bg-cyan-100'
    },
    {
      id: '3',
      title: 'List of cinemas',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🎬',
      iconBg: 'bg-purple-100'
    },
    {
      id: '4',
      title: 'List of good cafes in Paris',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🍽️',
      iconBg: 'bg-blue-100'
    },
    {
      id: '5',
      title: 'Famous tourist attractions',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🏛️',
      iconBg: 'bg-cyan-100'
    },
    {
      id: '6',
      title: 'List of cinemas',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accusam sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes'],
      icon: '🎬',
      iconBg: 'bg-purple-100'
    }
  ];

  return (
    <div className="bg-white p-4 pb-8 rounded-xl mt-6">
      <div className="">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-1">My Favorites</h1>
            <p className="text-gray-600">All the lists you've created are available here</p>
          </div>
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium">
            View All
          </button>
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
          {cardData.map((card) => (
            <ListCard
              key={card.id}
              {...card}
              isFavorited={favorites.includes(card.id)}
              onToggleFavorite={toggleFavorite}
            />
          ))}
        </CardGrid>
      </div>
    </div>
  );
};

export default MyFavoritesDashboard;