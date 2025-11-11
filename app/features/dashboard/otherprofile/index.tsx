// import React from 'react'
// import ProfileList from '~/Components/chunks/profile-chunk/ProfileList'
// import ProfileHeader from '~/Components/chunks/profile-chunk/ProfileOverview'
// import { useUserStore } from '~/stores/UserStore'

// const index = () => {
//     const {user} = useUserStore()
//   return (
//     <div className='px-[3%]'>
//         <div className='my-6'>
//         <ProfileHeader
//         name={user?.name || ""}
//         lists={user?.list_count || ""}
//         followers={user?.followed_count || 0}
//         following={user?.followers_count || 0}
//         likes={user?.total_likes?.toString() || ""}
//         bio="Hello everyone! I am a person who is passionate about traveling and always looking for opportunities to explore the world around me..."
//         externalLinks={[
//           { platform: "linkedin", url: "https://linkedin.com" },
//           { platform: "facebook", url: "https://facebook.com" },
//           { platform: "google", url: "https://google.com" },
//         ]}
//       />
//         </div>
//         <div>
//             <ProfileList />
//         </div>
//     </div>
//   )
// }

// export default index
import React, { useState } from 'react';
import { Icon } from '@iconify/react';

interface ExternalLink {
  platform: string;
  url: string;
}

interface ProfileData {
  name: string;
  username?: string;
  lists: string;
  followers: number;
  following: number;
  likes: string;
  bio: string;
  externalLinks?: ExternalLink[];
  badges?: string[];
}

interface ListItem {
  id: string;
  title: string;
  icon: string;
  iconBg: string;
  timestamp: string;
  description: string;
  reactions: number;
  saved: number;
  shares: number;
  tags: string[];
  location?: string;
  personalityColor: string;
  isFavorite: boolean;
}

const ProfilePage: React.FC = () => {
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [sortBy, setSortBy] = useState('Top Engaged List');

  // Mock data - replace with API calls
  const profileData: ProfileData = {
    name: 'Aneurin',
    lists: '5',
    followers: 381,
    following: 28,
    likes: '15.6 N',
    bio: 'Hello everyone! I am a person who is passionate about traveling and always looking for opportunities to explore the world around me. Each trip for me is not only a time to relax but also an opportunity to experience the cultures, customs and cuisines of the places I visit. I love the feeling of going to new places, immersing myself in a different atmosphere and getting to know interesting people. With each trip, I always find ways to explore more deeply about that place, from visiting famous landmarks to participating in activities that are imbued with local identity. Traveling helps me broaden my horizons, learn many new things and create unforgettable memories. I also love taking photos and recording special moments throughout the journey, so that every time I look back, I can recall the wonderful experiences...',
    externalLinks: [
      { platform: 'linkedin', url: '#' },
      { platform: 'facebook', url: '#' },
      { platform: 'google', url: '#' }
    ],
    badges: ['Most Followed 2024', 'Top Contributor 2025']
  };

  const lists: ListItem[] = [
    {
      id: '1',
      title: 'List of good cafes in Paris',
      icon: 'mdi:silverware-fork-knife',
      iconBg: 'bg-pink-100',
      timestamp: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Coffee', '3 Notes'],
      location: 'Paris',
      personalityColor: 'bg-gradient-to-r from-red-400 to-orange-400',
      isFavorite: true
    },
    {
      id: '2',
      title: 'Famous tourist attractions',
      icon: 'mdi:ferris-wheel',
      iconBg: 'bg-blue-100',
      timestamp: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Coffee', '3 Notes'],
      location: 'Paris',
      personalityColor: 'bg-gradient-to-r from-purple-400 to-pink-400',
      isFavorite: true
    },
    {
      id: '3',
      title: 'List of cinemas',
      icon: 'mdi:movie-open',
      iconBg: 'bg-purple-100',
      timestamp: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Coffee', '3 Notes'],
      location: 'Paris',
      personalityColor: 'bg-gradient-to-r from-red-400 to-orange-400',
      isFavorite: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-sm mb-8">
          <div className="flex flex-col md:flex-row items-start justify-between gap-6">
            {/* Left Section */}
            <div className="flex items-start gap-4 flex-1">
              <div className="h-20 w-20 rounded-2xl bg-[#2D3B7E] flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
                {profileData.name.charAt(0).toUpperCase()}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h1 className="text-2xl md:text-3xl font-semibold text-gray-900">
                    {profileData.name}
                  </h1>
                  <Icon
                    icon="mdi:check-decagram"
                    className="text-blue-500"
                    width={24}
                    height={24}
                  />
                  <button className="px-4 py-1.5 text-sm border border-orange-400 text-orange-500 rounded-full hover:bg-orange-50 transition">
                    Follow
                  </button>
                </div>

                <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1.5">
                    <Icon icon="mdi:view-list" width={16} height={16} />
                    <span className="font-semibold text-gray-900">{profileData.lists}</span>
                    <span>Lists</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icon icon="mdi:account-group-outline" width={16} height={16} />
                    <span className="font-semibold text-gray-900">{profileData.followers}</span>
                    <span>Followers</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icon icon="mdi:account-outline" width={16} height={16} />
                    <span className="font-semibold text-gray-900">{profileData.following}</span>
                    <span>Following</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Icon icon="mdi:heart-outline" width={16} height={16} />
                    <span className="font-semibold text-gray-900">{profileData.likes}</span>
                    <span>Likes</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Section - Badges */}
            <div className="flex items-center gap-3">
              {profileData.badges?.map((badge, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center justify-center w-24 h-24 border-2 border-green-500 rounded-full p-2"
                >
                  <Icon icon="mdi:trophy-outline" className="text-green-600" width={24} height={24} />
                  <span className="text-xs text-center text-green-700 font-medium mt-1">
                    {badge.split(' ')[0]}<br />{badge.split(' ')[1]}<br />{badge.split(' ')[2]}
                  </span>
                </div>
              ))}
              <span className="text-gray-500 text-lg">+ 3</span>
            </div>
          </div>

          {/* External Links */}
          <div className="flex items-center gap-3 mt-6">
            <a href="#" className="text-blue-600 text-sm font-medium hover:underline">
              External profile link
            </a>
            {profileData.externalLinks?.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition"
              >
                <Icon
                  icon={
                    link.platform === 'linkedin'
                      ? 'mdi:linkedin'
                      : link.platform === 'facebook'
                      ? 'mdi:facebook'
                      : 'flat-color-icons:google'
                  }
                  width={24}
                  height={24}
                />
              </a>
            ))}
          </div>

          {/* Bio */}
          <p className="mt-6 text-gray-700 leading-relaxed text-sm">
            {profileData.bio}
          </p>
        </div>

        {/* Public Lists Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-2">PUBLIC LISTS</h2>
            <p className="text-center text-gray-500 text-sm">
              These are all the public lists that users have created.
            </p>
          </div>

          {/* Filters and Sort */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full md:w-auto">
                <span className="text-sm text-gray-600">Filter by:</span>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:grid" width={16} height={16} />
                  Category
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:map-marker" width={16} height={16} />
                  Location
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:chart-line" width={16} height={16} />
                  Status
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Sort by:</span>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:sort" width={16} height={16} />
                  {sortBy}
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-orange-100 text-orange-600' : 'bg-white text-gray-600'}`}
                  >
                    <Icon icon="mdi:view-grid" width={20} height={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-orange-100 text-orange-600' : 'bg-white text-gray-600'}`}
                  >
                    <Icon icon="mdi:view-list" width={20} height={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lists Grid */}
          <div className="p-6">
            <div className={`grid ${viewMode === 'grid' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'} gap-6`}>
              {lists.map((list) => (
                <div
                  key={list.id}
                  className="border border-gray-200 rounded-xl p-5 hover:shadow-md transition-shadow bg-white"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`${list.iconBg} w-12 h-12 rounded-xl flex items-center justify-center`}>
                        <Icon icon={list.icon} width={24} height={24} className="text-gray-700" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-base">{list.title}</h3>
                        <div className="flex items-center gap-1.5 text-xs text-gray-500 mt-1">
                          <Icon icon="mdi:clock-outline" width={14} height={14} />
                          {list.timestamp}
                        </div>
                      </div>
                    </div>
                    <button className="text-red-500 hover:text-red-600">
                      <Icon icon="mdi:heart" width={20} height={20} />
                    </button>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {list.description}
                    <button className="text-blue-600 hover:underline ml-1">See more...</button>
                  </p>

                  <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center gap-1.5">
                      <Icon icon="mdi:emoticon-outline" width={16} height={16} className="text-blue-500" />
                      <span className="font-semibold text-gray-900">{list.reactions}</span>
                      <span className="text-xs">reaction</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Icon icon="mdi:bookmark-outline" width={16} height={16} />
                      <span className="font-semibold text-gray-900">{list.saved}</span>
                      <span className="text-xs">saved</span>
                    </div>
                    <div className="text-xs text-gray-500 ml-auto">
                      {list.shares} shares
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`${list.personalityColor} text-white text-xs px-3 py-1 rounded-full font-medium`}>
                      Personality Color
                    </span>
                    {list.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">
                        {tag}
                      </span>
                    ))}
                    {list.location && (
                      <span className="flex items-center gap-1 text-xs text-gray-600">
                        <Icon icon="mdi:map-marker" width={14} height={14} />
                        {list.location}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;