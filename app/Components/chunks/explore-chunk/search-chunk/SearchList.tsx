import { useState } from 'react';
import { Icon } from '@iconify/react';
import useSearch from './useSearch';
import ListCard from '~/Components/UI/ListCard';
import CardGrid from '~/Components/UI/CardGrid';
import bg from "~/assets/illustrations/list-bg.svg"
import reversed from "~/assets/illustrations/list-bg-reversed.svg"

const SearchList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchBy, setSearchBy] = useState('All');
  const [showFilters, setShowFilters] = useState(false);
  const [showSearchByDropdown, setShowSearchByDropdown] = useState(false);

  const searchByOptions = ['All', 'Lists', 'Users', 'Businesses', 'Locations'];
    let length = 0;
  const { searchedList, isLoading, error, hasSearched, search, clearSearch, updateFilters } = useSearch({
    searchBy,
  });
    if (searchedList){
    length= searchedList.length
  }else{
    length = 0
  }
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


  const filterOptions = [
    { id: 'category', label: 'Category', icon: 'ph:grid-three' },
    { id: 'engagement', label: 'Engagement', icon: 'ph:chart-line' },
    { id: 'location', label: 'Location', icon: 'ph:map-pin' },
    { id: 'listType', label: 'List Type', icon: 'ph:list-bullets' },
    { id: 'time', label: 'Time', icon: 'ph:clock' },
    { id: 'users', label: 'Users you follow', icon: 'ph:users' },
    { id: 'vibe', label: 'Vibe and personality', icon: 'ph:sparkle' }
  ];


  return (
    <div className="">
      <div className="bg-light py-8 px-4 relative flex items-center justify-center h-[196px]">
        {/* Search Bar */}
        <img src={bg} alt="" height={196} className='absolute top-0 right-0 h-[196px]'/>
        <img src={reversed} alt="" height={196} className='absolute top-0 left-0 h-[196px]'/>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden mx-auto w-full max-w-6xl">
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
        
      </div>
      {hasSearched ? (
          <div className='px-[3%] mt-10'>
            {/* Header */}
            <div className="mb-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2 madimi-one-regular">RESULTS ({length})</h1>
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

            <CardGrid columns={3} gap={6}>
          {searchedList?.map((card) => (
            <ListCard
               key={card.id}
              title={card.name}
              id={card.id}
              published_at={card.published_at}
              description={card.notes}
              reactions={card.likes}
              saves={card.saves}
              shares={card.shared_with.length}
              is_pinned={card.isPinned}
              is_followed={card.account_is_followed}
            //   onToggleFavorite={toggleFavorite}
              location={card.location}
              is_liked={card.is_liked}
              is_saved={card.is_saved}
              account={card.account}
              category={card.category}
              // onToggleFavorite={toggleFavorite}
            />
          ))}
        </CardGrid>
          </div>
        ) : (
          /* Empty State - Before Search */
          <div className="flex flex-col items-center justify-center py-20">
            {/* <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Start Your Search</h3>
            <p className="text-gray-500">Enter a search term and click Search to see results</p> */}
          </div>
        )}
    </div>
  );
};

export default SearchList;