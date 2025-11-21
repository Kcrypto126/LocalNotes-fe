import React, { useState } from 'react';
import EngagementCard from "./EngagementCard"
import type { EngagementCardProps } from './EngagementCard'; 
import useEngagement from './useEngagement';
import { useUserStore } from '~/stores/UserStore';

interface MostEngagedSectionProps {
  // Props can be added here
}

const MostEngaged: React.FC<MostEngagedSectionProps> = () => {
  const [activeTab, setActiveTab] = useState<'creators' | 'lists' | 'businesses'>('creators');
  const { user } = useUserStore();
  const { topCreators, isLoading, error } = useEngagement(
    user?.account_type ? { account_type: user.account_type } : undefined
  );

  // Debug log
  if (topCreators) {
    console.log('Top Creators:', topCreators);
  }

  const listsData: EngagementCardProps[] = [
    // ...
  ];
  
  const businessesData: EngagementCardProps[] = [
    // ...
  ];

  // Loading component
  const renderLoading = () => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-200 rounded-lg p-6 h-40"></div>
        </div>
      ))}
    </div>
  );

  // Error component
  const renderError = () => (
    <div className="text-center py-8">
      <div className="text-red-500 text-lg mb-2">⚠️ Failed to load data</div>
      <p className="text-gray-600 mb-4">
        {error?.message || 'Something went wrong while fetching the data.'}
      </p>
      <button
        onClick={() => window.location.reload()}
        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
      >
        Try Again
      </button>
    </div>
  );

  // Empty state component
  const renderEmptyState = () => (
    <div className="text-center py-8">
      <div className="text-gray-400 text-lg mb-2">📭 No data available</div>
      <p className="text-gray-600">There are no {activeTab} to display at the moment.</p>
    </div>
  );

  const renderCreatorsContent = () => {
    if (isLoading) {
      return renderLoading();
    }

    if (error) {
      return renderError();
    }

    if (!topCreators || topCreators.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {topCreators.map((card) => (
          <EngagementCard 
            key={card.id}
            name={card.name}
            description={''}
            followers={card.followers_count}
          />
        ))}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'creators':
        return renderCreatorsContent();
      case 'lists':
        return (
          <div>
            {isLoading ? renderLoading() : <p>Content for Lists goes here...</p>}
          </div>
        );
      case 'businesses':
        return (
          <div>
            {isLoading ? renderLoading() : <p>Content for Businesses goes here...</p>}
          </div>
        );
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
              : 'text-gray-400 border border-gray-300 hover:bg-gray-50'
          }`}
          onClick={() => setActiveTab('creators')}
          disabled={isLoading}
        >
          Creators {isLoading && activeTab === 'creators' && '...'}
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'lists'
              ? 'bg-primary text-white'
              : 'text-gray-400 border border-gray-300 hover:bg-gray-50'
          }`}
          onClick={() => setActiveTab('lists')}
          disabled={isLoading}
        >
          Lists
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === 'businesses'
              ? 'bg-primary text-white'
              : 'text-gray-400 border border-gray-300 hover:bg-gray-50'
          }`}
          onClick={() => setActiveTab('businesses')}
          disabled={isLoading}
        >
          Businesses
        </button>
      </div>

      {renderContent()}
    </div>
  );
};

export default MostEngaged;