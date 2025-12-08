import { Icon } from '@iconify/react';
import { useState } from 'react';
import CreatorCard from '../../../UI/CreatorCard';
import PlaceCard from '~/Components/UI/PlaceCard';
import TrendingLists from '../trending-chunk/TrendingList';
import { useCommunityPicks } from './useDiscover';
import { useGetCreators } from './useDiscover';
import { useUserStore } from '~/stores/UserStore';

// Loading components
const PlaceCardSkeleton = () => (
  <div className="w-[49%] bg-white rounded-lg shadow-sm p-4 animate-pulse">
    <div className="flex items-center gap-3 mb-3">
      <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2"></div>
      </div>
    </div>
    <div className="h-3 bg-gray-200 rounded mb-2"></div>
    <div className="h-3 bg-gray-200 rounded w-2/3"></div>
  </div>
);

const CreatorCardSkeleton = () => (
  <div className="bg-white rounded-lg shadow-sm p-4 animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
      <div className="flex-1">
        <div className="h-4 bg-gray-200 rounded w-1/2 mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-3/4"></div>
      </div>
    </div>
  </div>
);

const DiscoverySections = () => {
  const { user } = useUserStore();
  const account_type = user?.account_type;
  
  // Use the hooks with proper error handling
  const { 
    community: communityPicks = [], 
    isLoading: isCommunityLoading, 
    error: communityError 
  } = useCommunityPicks();
  
  const { 
    creators = [], 
    isLoading: isCreatorsLoading, 
    error: creatorsError 
  } = useGetCreators(account_type || ''); // Provide fallback empty string

  const mockCreators = [
    { letter: 'G', bgColor: 'bg-green-400', name: 'Gerda', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'C', bgColor: 'bg-orange-300', name: 'Caryln', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'O', bgColor: 'bg-blue-400', name: 'Oralie', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'V', bgColor: 'bg-teal-300', name: 'Verity', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] }
  ];

  // Use actual data if available, otherwise fallback to mock data
  const displayCreators = creators.length > 0 ? creators : mockCreators;

  return (
    <div className="bg-gray-50 min-h-screen p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        <TrendingLists />
        
        {/* Community Pick and Discover New Creators */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Community Pick Section */}
          <section className='col-span-2'>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl text-gray-900 madimi-one-regular">Community Pick</h2>
                <span className="px-2 py-1 bg-gray-200 rounded-full text-sm text-gray-600">
                  ({isCommunityLoading ? '...' : communityPicks.length})
                </span>
              </div>
            </div>

            {communityError && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                Error loading community picks: {communityError.message}
              </div>
            )}

            <div className="flex items-center justify-between flex-wrap gap-3">
              {isCommunityLoading ? (
                // Loading state for community picks
                <>
                  <PlaceCardSkeleton />
                  <PlaceCardSkeleton />
                  <PlaceCardSkeleton />
                  <PlaceCardSkeleton />
                </>
              ) : communityPicks.length > 0 ? (
                // Actual data
                communityPicks.map((place) => (
                  <PlaceCard 
                    key={place.id}
                    share_count={place.share_count}
                    shares_summary={place.shares_summary}
                    notes={place.notes}
                    name={place.name}
                    className="w-[49%]" 
                  />
                ))
              ) : (
                // Empty state
                <div className="w-full text-center py-8 text-gray-500">
                  No community picks available
                </div>
              )}
            </div>

            <button className="w-full mt-4 py-2 text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-2">
              <span>All List ({isCommunityLoading ? '...' : communityPicks.length})</span>
              <Icon icon="ph:caret-down" className="w-4 h-4" />
            </button>
          </section>

          {/* Discover New Creators Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl text-gray-900 madimi-one-regular">Discover New Creators</h2>
                <span className="px-2 py-1 bg-gray-200 rounded-full text-sm text-gray-600">
                  ({isCreatorsLoading ? '...' : displayCreators.length})
                </span>
              </div>
            </div>

            {creatorsError && (
              <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
                Error loading creators: {creatorsError.message}
              </div>
            )}

            <div className="space-y-3">
              {isCreatorsLoading ? (
                // Loading state for creators
                <>
                  <CreatorCardSkeleton />
                  <CreatorCardSkeleton />
                  <CreatorCardSkeleton />
                  <CreatorCardSkeleton />
                </>
              ) : displayCreators.length > 0 ? (
                // Actual data or fallback mock data
                displayCreators.map((creator, index) => (
                  <CreatorCard key={index} {...creator} />
                ))
              ) : (
                // Empty state
                <div className="text-center py-8 text-gray-500">
                  No creators available
                </div>
              )}
            </div>

            <button className="w-full mt-4 py-2 text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-2">
              <span>All List ({isCreatorsLoading ? '...' : displayCreators.length})</span>
              <Icon icon="ph:caret-down" className="w-4 h-4" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DiscoverySections;