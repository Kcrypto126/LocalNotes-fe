import { useState } from 'react';
import { Icon } from '@iconify/react';
import useExplore from './useExplore';

const SearchList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBy, setSearchBy] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [showSearchByDropdown, setShowSearchByDropdown] = useState(false);

  const searchByOptions = ['All', 'Lists', 'Users', 'Businesses', 'Locations'];

  const { data, isLoading, error, hasSearched, search, clearSearch, updateFilters } = useExplore({
    searchBy,
  });

  const handleSearch = () => {
    if (searchQuery.trim()) {
      search(searchQuery, { searchBy });
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleFilterChange = (filterKey: string, value: string) => {
    updateFilters({ [filterKey]: value });
  };

  const results = [
    {
      id: 1,
      title: 'List of good cafes in Paris',
      icon: '🍽️',
      iconBg: 'bg-blue-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: true
    },
    {
      id: 2,
      title: 'Famous tourist attractions',
      icon: '🏛️',
      iconBg: 'bg-cyan-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: true
    },
    {
      id: 3,
      title: 'List of cinemas',
      icon: '🎬',
      iconBg: 'bg-purple-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: true
    },
    {
      id: 4,
      title: 'List of good cafes in Paris',
      icon: '🍽️',
      iconBg: 'bg-blue-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: false
    },
    {
      id: 5,
      title: 'Famous tourist attractions',
      icon: '🏛️',
      iconBg: 'bg-cyan-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: false
    },
    {
      id: 6,
      title: 'List of cinemas',
      icon: '🎬',
      iconBg: 'bg-purple-100',
      timeAgo: '4 hours ago',
      description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque. Quis lobortis nisl cursus dum sit nulla accum',
      reactions: 201,
      saved: 99,
      shares: 201,
      tags: ['Personality Color', 'Coffee', '3 Notes', 'Paris'],
      isPinned: false
    }
  ];

  const filterOptions = [
    { id: 'category', label: 'Category', icon: 'ph:grid-three' },
    { id: 'engagement', label: 'Engagement', icon: 'ph:chart-line' },
    { id: 'location', label: 'Location', icon: 'ph:map-pin' },
    { id: 'listType', label: 'List Type', icon: 'ph:list-bullets' },
    { id: 'time', label: 'Time', icon: 'ph:clock' },
    { id: 'users', label: 'Users you follow', icon: 'ph:users' },
    { id: 'vibe', label: 'Vibe and personality', icon: 'ph:sparkle' }
  ];

  const getTagColor = (index: number) => {
    const colors = [
      'bg-gradient-to-r from-red-300 to-orange-300',
      'bg-gradient-to-r from-purple-300 to-pink-300',
      'bg-gradient-to-r from-orange-300 to-yellow-300',
      'bg-gradient-to-r from-blue-300 to-purple-300'
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Search Bar */}
        <div className="mb-8 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex items-center">
            <div className="flex items-center flex-1 px-6 py-4">
              <Icon icon="ph:magnifying-glass" className="w-6 h-6 text-gray-400 mr-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search for lists, lists, users, businesses ..."
                className="flex-1 outline-none text-gray-700 placeholder-gray-400"
              />
            </div>

            {/* Search By Dropdown */}
            <div className="relative border-l border-gray-200">
              <button
                onClick={() => setShowSearchByDropdown(!showSearchByDropdown)}
                className="flex items-center gap-2 px-6 py-4 text-gray-700 hover:bg-gray-50"
              >
                <span className="font-medium">Search By</span>
                <Icon icon="ph:caret-down" className="w-5 h-5" />
              </button>

              {showSearchByDropdown && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                  {searchByOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSearchBy(option);
                        setShowSearchByDropdown(false);
                      }}
                      className={`w-full text-left px-4 py-2 hover:bg-gray-50 ${
                        searchBy === option ? 'bg-orange-50 text-orange-600' : 'text-gray-700'
                      }`}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Search Button */}
            <button
              onClick={handleSearch}
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 flex items-center gap-2 font-medium"
            >
              <span>Search</span>
              <Icon icon="ph:magnifying-glass-bold" className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Results Section - Only show if searched */}
        {hasSearched ? (
          <>
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">RESULTS (100)</h1>
                  <p className="text-gray-500">All your search results are displayed here</p>
                </div>
                <div className="flex items-center gap-3">
                  {showFilters && (
                    <button
                      onClick={() => setShowFilters(false)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      <Icon icon="ph:x" className="w-4 h-4" />
                      Clear Filters
                    </button>
                  )}
                  {!showFilters && (
                    <button
                      onClick={() => setShowFilters(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                    >
                      <Icon icon="ph:funnel" className="w-4 h-4" />
                      Filter Results
                    </button>
                  )}
                  <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                    <Icon icon="ph:map-trifold" className="w-4 h-4" />
                    Map View
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600">
                    <Icon icon="ph:sparkle" className="w-4 h-4" />
                    Try Smart Picks
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Bar */}
            {showFilters && (
              <div className="mb-6 p-4 bg-white rounded-lg border border-gray-200">
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="text-sm font-medium text-gray-700">Filter search result by:</span>
                  {filterOptions.map((filter) => (
                    <button
                      key={filter.id}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
                    >
                      <Icon icon={filter.icon} className="w-4 h-4" />
                      <span>{filter.label}</span>
                      <Icon icon="ph:caret-down" className="w-4 h-4" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Results Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {results.map((result, index) => (
                <div
                  key={result.id}
                  className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
                >
                  {/* Card Header */}
                  <div className="flex items-start gap-3 mb-4">
                    <div className={`w-12 h-12 ${result.iconBg} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <span className="text-2xl">{result.icon}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                        {result.title}
                      </h3>
                      <div className="flex items-center gap-1 text-sm text-gray-500">
                        <Icon icon="ph:clock" className="w-4 h-4" />
                        <span>{result.timeAgo}</span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-red-500">
                      {result.isPinned ? (
                        <Icon icon="ph:push-pin-fill" className="w-5 h-5 text-red-500" />
                      ) : (
                        <Icon icon="ph:push-pin" className="w-5 h-5" />
                      )}
                    </button>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-gray-600 mb-4 line-clamp-3">
                    {result.description}{' '}
                    <button className="text-blue-500 hover:underline">See more...</button>
                  </p>

                  {/* Stats */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-600">
                    <div className="flex items-center gap-1">
                      <div className="flex items-center">
                        <Icon icon="ph:thumbs-up-fill" className="w-4 h-4 text-blue-500" />
                        <Icon icon="ph:heart-fill" className="w-4 h-4 text-red-500 -ml-1" />
                      </div>
                      <span>{result.reactions} reaction</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon icon="ph:bookmark-simple-fill" className="w-4 h-4" />
                      <span>{result.saved} saved</span>
                    </div>
                    <div className="ml-auto">
                      <span>{result.shares} shares</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {result.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className={`px-3 py-1 rounded-full text-xs font-medium text-gray-800 ${
                          tagIndex === 0 ? getTagColor(index) : 'bg-gray-100'
                        }`}
                      >
                        {tag === 'Paris' ? (
                          <span className="flex items-center gap-1">
                            <Icon icon="ph:map-pin-fill" className="w-3 h-3" />
                            {tag}
                          </span>
                        ) : (
                          tag
                        )}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          /* Empty State - Before Search */
          <div className="flex flex-col items-center justify-center py-20">
            {/* <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Start Your Search</h3>
            <p className="text-gray-500">Enter a search term and click Search to see results</p> */}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchList;