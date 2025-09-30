import React, { useState } from 'react';
import EngagementCard from "./EngagementCard"
import type { EngagementCardProps } from './EngagementCard'; // Import the props interface

interface MostEngagedSectionProps {
  // Props can be added here
}

const MostEngaged: React.FC<MostEngagedSectionProps> = () => {
  const [activeTab, setActiveTab] = useState<'creators' | 'lists' | 'businesses'>('creators');

  // Dummy data (initial prop is no longer needed)
  const creatorsData: Omit<EngagementCardProps, 'initial'>[] = [
    {
      name: 'Gerda',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis eleifen...',
      followers: 'Zaid, Lynk and 201 others follows',
      bgColor: '#ECEEF8',
    },
    {
      name: 'Carlyn',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis eleifen...',
      followers: 'Zaid, Lynk and 201 others follows',
      bgColor: '#FFEEEE',
    },
    {
      name: 'Oralie',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis eleifen...',
      followers: 'Zaid, Lynk and 201 others follows',
      bgColor: '#EFF2F3',
    },
    {
      name: 'Oralie',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis eleifen...',
      followers: 'Zaid, Lynk and 201 others follows',
      bgColor: '#EFF2F3',
    },
  ];

  // Dummy data for other tabs
  const listsData: EngagementCardProps[] = [
    // ...
  ];
  const businessesData: EngagementCardProps[] = [
    // ...
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'creators':
        return (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
            {creatorsData.map((card, index) => (
              <EngagementCard key={index} {...card} />
            ))}
          </div>
        );
      case 'lists':
        return <p>Content for Lists goes here...</p>;
      case 'businesses':
        return <p>Content for Businesses goes here...</p>;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-8 mt-12 bg-white rounded-2xl">
      <h2 className="font-bold text-2xl mb-4">Most Engaged</h2>

      <div className="flex gap-2 mb-4">
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'creators'
              ? 'bg-primary text-white'
              : 'text-gray-400 border border-gray-300 '
          }`}
          onClick={() => setActiveTab('creators')}
        >
          Creators
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'lists'
              ? 'bg-primary text-white'
              : 'text-gray-400 border border-gray-300 '
          }`}
          onClick={() => setActiveTab('lists')}
        >
          Lists
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'businesses'
              ? 'bg-primary text-white'
              : 'text-gray-400 border border-gray-300 '
          }`}
          onClick={() => setActiveTab('businesses')}
        >
          Businesses
        </button>
      </div>

      {renderContent()}
    </div>
  );
};

export default MostEngaged;