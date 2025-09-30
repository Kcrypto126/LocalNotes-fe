import React, { useState, useEffect } from 'react';
import useActivityFeed from './useActivityFeed';
import ActivityFeedSkeleton from './ActivitySkeleton';
import type { ActivityItemDAO } from '~/http/list-api/type';
import ActivityItemComponent from './ActivityItemComponent';

interface ActivityFeedProps {
  endpoint?: string;
  title?: string;
  subtitle?: string;
  className?: string;
  onListClick?: (listUrl: string, listName: string) => void;
  onRefresh?: () => void;
}

const ActivityFeed: React.FC<ActivityFeedProps> = ({
  endpoint,
  title = "Activity Feed",
  subtitle = "The activities of the people you follow are all here.",
  className = "",
  onListClick,
  onRefresh
}) => {
  

  const handleRefresh = () => {
    onRefresh?.();
  };

  const handleListClick = (listUrl: string, listName: string) => {
    console.log(`Navigating to: ${listUrl} (${listName})`);
    onListClick?.(listUrl, listName);
  };
const h = useActivityFeed();
  if (h.error) {
    return (
      <div className={`bg-white rounded-lg shadow-sm border border-gray-200 p-6 ${className}`}>
        <div className="text-center py-8">
          <div className="text-red-500 mb-2">⚠️</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Failed to load activities
          </h3>
          <p className="text-gray-600 mb-4">{h.error}</p>
          <button
            onClick={handleRefresh}
            className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors duration-200"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }
     
  return (
    <div className={`bg-white rounded-lg shadow-sm border h-full border-gray-200 max-w-[500px] ${className}`}>
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
            <p className="text-gray-600 mt-1">{subtitle}</p>
          </div>
          {/* {!h.isLoading && (
            <button
              onClick={handleRefresh}
              className="px-3 py-1.5 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-md transition-colors duration-200"
              title="Refresh activities"
            >
              🔄 Refresh
            </button>
          )} */}
        </div>
      </div>
      <div className="px-6 py-4">
        {h.isLoading ? (
          <ActivityFeedSkeleton />
        ): h?.activities?.data?.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 mb-2">📝</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No activities yet
            </h3>
            <p className="text-gray-600">
              Follow some people to see their activities here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {h?.activities?.data?.map((activity: any) => (
              <ActivityItemComponent
                key={activity.id}
                activity={activity}
                onListClick={handleListClick}
              />
            ))}
          </div>
        )}
        
        {h.error && h?.activities?.data?.length! > 0 && (
          <div className="mt-4 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
            <div className="text-yellow-800 text-sm">
              ⚠️ {h.error}
            </div>
          </div>
        ) }
      </div> 
    </div>
  );
};

export { ActivityFeed, useActivityFeed };