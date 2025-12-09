import React from "react";
import { useState, useEffect, useCallback, useRef } from "react";
import { Icon } from "@iconify/react";
import useSearch from "../chunks/explore-chunk/search-chunk/useSearch";
import underline from "~/assets/illustrations/underline.svg"
import one from "~/assets/images/hero-one.png"
import two from "~/assets/images/hero-two.png"
import three from "~/assets/images/hero-three.png"
import four from "~/assets/images/hero-four.png"
import ListCard from "../UI/ListCard";
import CardGrid from "../UI/CardGrid";
import five from "~/assets/images/hero-five.png"
import six from "~/assets/images/hero-six.png"
import listService from "~/http/list-api/list.service";
import type { ListItemDAO } from "~/http/list-api/types";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";

function Hero() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBy, setSearchBy] = useState('All')
  const [searchResults, setSearchResults] = useState<ListItemDAO[]>([])
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const navigate = useNavigate()
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const [imagesLoaded, setImagesLoaded] = useState({
    main: false,
    delayed: false
  });
  
  // Add refs for search input and results container
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);
  
  let length = 0;
  
  const { searchedList, isLoading, error, hasSearched, search, clearSearch, updateFilters } = useSearch({
    searchBy,
  });
  
  if (searchedList) {
    length = searchedList.length
  } else {
    length = 0
  }
  
  const searchLists = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      setIsSearching(false);
      return;
    }
    
    try {
      setIsSearching(true);
      setShowSearchResults(true); // Show results container when searching
      const response = await listService.searchLists({ query });
      
      if (response.data?.data) {
        setSearchResults(response.data.data);
        console.log("Search results:", response.data.data);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Error searching users:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };
  
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      // Check if click is outside both search input and results container
      if (
        searchInputRef.current && 
        !searchInputRef.current.contains(event.target as Node) &&
        searchResultsRef.current && 
        !searchResultsRef.current.contains(event.target as Node)
      ) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showSearchResults]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      searchLists(searchQuery);
    } else {
      setShowSearchResults(false);
    }
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    
    // If input is cleared, hide results
    if (!value.trim()) {
      setShowSearchResults(false);
      setSearchResults([]);
    }
  };
  
  const handleClick = ()=>{
    navigate(`${PATHS.SIGNIN.url}`)
  } 
  
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  useEffect(() => {
    // Trigger main images fade-in
    setImagesLoaded(prev => ({ ...prev, main: true }));
    
    // Trigger delayed images fade-in after 1.5 seconds
    const delayedTimer = setTimeout(() => {
      setImagesLoaded(prev => ({ ...prev, delayed: true }));
    }, 1500);
    
    return () => {
      clearTimeout(delayedTimer);
    };
  }, []);

  return (
    <div>
      <div className="bg-light relative 2xl:pb-12">
        <div className="flex items-center w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl">
          <div className="w-full md:w-[53%] lg:w-[63%] xl:w-[55%] 2xl:w-[55%] pt-20 lg:pt-32 2xl:pt-[187px] text-black pb-28 lg:pb-40 xl:pb-[290px]">
            <h1 className="text-[40px] lg:text-[56px] xl:text-6xl 2xl:text-7xl font-semibold lg:leading-20 2xl:leading-[90px]">
              <span className="relative">Discover <img src={underline} alt="" className="w-[90px] lg:w-[190px] absolute -bottom-2" /></span> 
              Places <br /> Through People, Not <br className="max-md:hidden"/> Just Reviews
            </h1>
            <p className="mt-6 mb-6 lg:mb-14 text-base xl:text-lg 2xl:text-2xl font-normal lg:w-11/12">
              Build your own local lists, follow like-minded explorers, and get
              personalized picks with SmartPick
            </p>
            <div className="w-full xl:max-w-lg 2xl:max-w-xl relative">
              {/* Desktop Search Bar */}
              <div className="hidden md:flex items-center gap-3">
                <div className="flex items-center bg-white rounded-xl shadow-lg px-4 py-3 flex-1" ref={searchInputRef}>
                  <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Explore list"
                    value={searchQuery}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    disabled={isSearching}
                    className="w-full text-base text-gray-700 placeholder-gray-400 bg-transparent outline-none font-light"
                  />
                  {isSearching && (
                    <div className="ml-2">
                      <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-base font-medium transition-colors duration-200 whitespace-nowrap"
                >
                  Search
                </button>
              </div>

              {/* Mobile Search Bar */}
              <div className="md:hidden flex items-center bg-white rounded-lg shadow-lg overflow-hidden pr-4" ref={searchInputRef}>
                <div className="flex items-center pl-4 py-3 flex-1">
                  <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    placeholder="Explore list"
                    value={searchQuery}
                    onChange={handleInputChange}
                    onKeyPress={handleKeyPress}
                    disabled={isSearching}
                    className="w-full text-xs text-gray-700 placeholder-gray-400 placeholder:pl-2 bg-transparent outline-none font-light"
                  />
                  {isSearching && (
                    <div className="ml-2">
                      <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                    </div>
                  )}
                </div>
                <button
                  onClick={handleSearch}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-2 rounded-lg text-[9px] font-medium transition-colors duration-200"
                >
                  Search
                </button>
              </div>
              
              {/* Conditionally render search results container */}
              {showSearchResults && (
                <div 
                  ref={searchResultsRef}
                  className="absolute mt-3 bg-white max-h-[200px] w-full overflow-y-auto flex flex-col gap-y-3 no-scrollbar shadow-lg rounded-lg border border-gray-200 z-50"
                >
                  {isSearching ? (
                    <div className="flex items-center justify-center p-4">
                      <div className="w-6 h-6 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin mr-2"></div>
                      <span className="text-gray-600">Searching...</span>
                    </div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <div 
                        className="flex items-center px-3 py-2 gap-x-4 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors duration-150" 
                        onClick={handleClick} 
                        key={result.id}
                      >
                        <span className="bg-primary rounded-full w-8 h-8 flex items-center justify-center text-white font-medium">
                          {result.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="flex flex-col flex-1 min-w-0">
                          <h1 className="font-medium text-gray-900 truncate">{result.name}</h1>
                          <div 
                            className="text-gray-600 text-sm mb-1 max-h-[40px] overflow-hidden line-clamp-2" 
                            dangerouslySetInnerHTML={{ __html: result.notes }}
                          />
                          <span className="text-xs text-gray-500">{formatDate(result.created_at)}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-center p-6 text-gray-500 text-center">
                      No lists found. Please try searching for another list.
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
          
          {/* Main Images (1, 2, 3, 4) */}
          <img 
            src={one} 
            alt="" 
            className={`absolute z-10 right-0 top-0 hidden lg:block md:w-1/5 lg:w-[24%] 2xl:w-auto h-auto transition-all duration-1000 ${
              imagesLoaded.main ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} 
          />
          
          <img 
            src={two} 
            alt="" 
            className={`absolute z-10 right-[22%] lg:right-[26%] 2xl:right-[27%] top-10 2xl:top-16 hidden lg:block md:w-1/5 lg:w-[16%] xl:w-[19%] 2xl:w-auto h-auto transition-all duration-1000 ${
              imagesLoaded.main ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-10'
            }`} 
          />
          
          <img 
            src={three} 
            alt="" 
            className={`absolute z-10 right-3 lg:right-12 2xl:right-24 top-[51%] xl:top-1/2 2xl:top-[54%] hidden lg:block md:w-[19%] lg:w-1/5 h-auto transition-all duration-1000 ${
              imagesLoaded.main ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`} 
          />
          
          <img 
            src={four} 
            alt="" 
            className={`absolute z-10 right-[22%] lg:right-[25%] top-[57%] 2xl:right-[27%] lg:top-[45%] xl:top-[46%] 2xl:top-1/2 hidden lg:block md:w-1/4 max-2xl:w-3/4 h-auto transition-all duration-1000 ${
              imagesLoaded.main ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`} 
          />
          
          {/* Delayed Images (5 and 6) */}
          <img 
            src={five} 
            alt="" 
            className={`absolute z-20 right-[32%] lg:right-[36%] 2xl:right-[40%] top-[18%] hidden lg:block w-[14%] h-auto transition-all duration-1000 ${
              imagesLoaded.delayed ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`} 
          />
          
          <img 
            src={six} 
            alt="" 
            className={`absolute z-20 right-[22%] lg:right-[25%] top-4/5 2xl:right-[22%] hidden lg:block w-[7%] h-auto transition-all duration-1000 ${
              imagesLoaded.delayed ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
            }`} 
          />
        </div>
      </div>
    </div>
  );
}

export default Hero;