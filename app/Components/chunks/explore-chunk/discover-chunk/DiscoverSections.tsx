import { Icon } from '@iconify/react';
import { useState } from 'react';
import CreatorCard from '../../../UI/CreatorCard';
import PlaceCard from '~/Components/UI/PlaceCard';
import TrendingLists from '../trending-chunk/TrendingList';
import { useCommunityPicks } from './useDiscover';

// Trending List Card Component




const DiscoverySections = () => {
  const h = useCommunityPicks()
  const communityPicks = [
    { letter: 'A', bgColor: 'bg-cyan-100', name: 'Place A', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'B', bgColor: 'bg-teal-100', name: 'Place B', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'C', bgColor: 'bg-cyan-100', name: 'Place C', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'C', bgColor: 'bg-cyan-100', name: 'Place C', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] },
        { letter: 'C', bgColor: 'bg-cyan-100', name: 'Place C', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'D', bgColor: 'bg-cyan-100', name: 'Place D', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', shares: 201, people: ['Zaid', 'Lynk'] }
  ];

  const creators = [
    { letter: 'G', bgColor: 'bg-green-400', name: 'Gerda', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'C', bgColor: 'bg-orange-300', name: 'Caryln', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'O', bgColor: 'bg-blue-400', name: 'Oralie', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] },
    { letter: 'V', bgColor: 'bg-teal-300', name: 'Verity', verified: true, description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit...', followers: 201, people: ['Zaid', 'Lynk'] }
  ];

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
                <span className="px-2 py-1 bg-gray-200 rounded-full text-sm text-gray-600">(6)</span>
              </div>
            </div>
            <div className="flex items-center justify-between flex-wrap gap-3">
              {h?.community?.map((place, ) => (
                <PlaceCard key={place.id}
                  share_count={place.share_count}
                  shares_summary={place.shares_summary}
                  notes={place.notes}
                  name={place.name}
                 className={"w-[49%]"} />
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-2">
              <span>All List (6)</span>
              <Icon icon="ph:caret-down" className="w-4 h-4" />
            </button>
          </section>

          {/* Discover New Creators Section */}
          <section>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl text-gray-900 madimi-one-regular">Discover New Creators</h2>
                <span className="px-2 py-1 bg-gray-200 rounded-full text-sm text-gray-600">(6)</span>
              </div>
            </div>
            <div className="space-y-3">
              {creators.map((creator, index) => (
                <CreatorCard key={index} {...creator} />
              ))}
            </div>
            <button className="w-full mt-4 py-2 text-sm text-gray-600 hover:text-gray-900 flex items-center justify-center gap-2">
              <span>All List (6)</span>
              <Icon icon="ph:caret-down" className="w-4 h-4" />
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};

export default DiscoverySections;