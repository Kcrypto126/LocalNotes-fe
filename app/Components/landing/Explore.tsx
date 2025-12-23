import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Right from "~/assets/icons/icon Right.svg";
import bg from "~/assets/illustrations/bg-illustration.svg";
import ContentList from "./ContentList";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import listService from "~/http/list-api/list.service";
import type { ListItemDAO } from "~/http/list-api/types";
import { formatDate } from "~/utils/helpers/ui-helpers";

function Explore() {
  const [triggerAnimation, setTriggerAnimation] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBy, setSearchBy] = useState("All");
  const [isAnimating, setIsAnimating] = useState(false);
  const [searchResults, setSearchResults] = useState<ListItemDAO[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  
  const navigate = useNavigate();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const searchResultsRef = useRef<HTMLDivElement>(null);

  const contentItems = [
    {
      id: 1,
      icon: "ph:fork-knife-fill",
      iconColor: "text-[#232D64]",
      iconBg: "bg-[#ECEEF8]",
      title: "List of good cafes in Paris",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
    {
      id: 2,
      icon: "ph-synagogue-fill",
      iconColor: "text-[#025D86]",
      iconBg: "bg-[#E6F6FE]",
      title: "Famous tourist attractions",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
    {
      id: 3,
      icon: "mdi:filmstrip",
      iconColor: "text-[#642BB2]",
      iconBg: "bg-[#F4ECFF]",
      title: "List of cinemas",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.5 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease: "easeOut" as const },
    },
  };

  const searchLists = async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      setIsSearching(false);
      return;
    }

    try {
      setIsSearching(true);
      setShowSearchResults(true);
      const response = await listService.searchLists({ query });
      
      if (response.data?.data) {
        setSearchResults(response.data.data);
      } else {
        setSearchResults([]);
      }
    } catch (error) {
      console.error("Error searching lists:", error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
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
    
    if (!value.trim()) {
      setShowSearchResults(false);
      setSearchResults([]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleResultClick = () => {
    // Navigate to signin or appropriate page
    navigate(`${PATHS.SIGNIN.url}`);
  };

  return (
    <div
      className="min-h-fit pb-12 bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
      onMouseEnter={() => {
        if (!isAnimating) {
          setTriggerAnimation(true);
        }
      }}
    >
      <div className="w-11/12 mx-auto">
        <div className="px-4 pt-16 pb-36">
          <div className="w-11/12 mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Start Exploring Now
              </h1>
              <p className="text-gray-800 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
                Dive into popular categories and uncover spots your city's
                hiding. The best picks are just a scroll away
              </p>
            </div>
            
            {/* Desktop Search Bar */}
            <div className="bg-white hidden md:flex rounded-2xl shadow-lg p-2 mb-12 items-center mx-auto relative">
              <div className="flex items-center flex-1 px-4" ref={searchInputRef}>
                <Icon
                  icon="material-symbols:search"
                  className="w-5 h-5 text-gray-400 mr-3"
                />
                <input
                  type="text"
                  placeholder="Search for lists, users, businesses ..."
                  value={searchQuery}
                  onChange={handleInputChange}
                  onKeyPress={handleKeyPress}
                  disabled={isSearching}
                  className="flex-1 py-3 text-gray-700 placeholder-gray-400 bg-transparent outline-none"
                />
                {isSearching && (
                  <div className="ml-2">
                    <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                  </div>
                )}
              </div>

              <div className="flex items-center border-l border-gray-200 px-4">
                <select
                  value={searchBy}
                  onChange={(e) => setSearchBy(e.target.value)}
                  className="py-3 px-2 text-gray-700 bg-white rounded-md outline-none cursor-pointer"
                >
                  <option value="All">Search By</option>
                  <option value="Lists">Lists</option>
                  <option value="Users">Users</option>
                  <option value="Businesses">Businesses</option>
                </select>
              </div>
              <button 
                onClick={handleSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2 ml-2"
              >
                <span>Search</span>
                <Icon icon="material-symbols:search" className="w-4 h-4" />
              </button>
              
              {/* Search Results Dropdown */}
              {showSearchResults && (
                <div 
                  ref={searchResultsRef}
                  className="absolute top-full mt-2 bg-white max-h-[250px] w-full overflow-y-auto flex flex-col gap-y-3 no-scrollbar shadow-lg rounded-lg border border-gray-200 z-50 left-0 right-0"
                >
                  {isSearching ? (
                    <div className="flex items-center justify-center p-4">
                      <div className="w-6 h-6 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin mr-2"></div>
                      <span className="text-gray-600">Searching...</span>
                    </div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <div 
                        className="flex items-center px-4 py-3 gap-x-4 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors duration-150" 
                        onClick={handleResultClick} 
                        key={result.id}
                      >
                        <span className="bg-orange-500 rounded-full w-10 h-10 flex items-center justify-center text-white font-medium text-lg">
                          {result.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="flex flex-col flex-1 min-w-0">
                          <h1 className="font-medium text-gray-900 text-lg truncate">{result.name}</h1>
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
                      No results found. Please try a different search.
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Mobile Search Bar */}
            <div className="md:hidden flex items-center bg-white rounded-lg shadow-lg overflow-hidden pr-4 mb-12 relative" ref={searchInputRef}>
              <div className="flex items-center pl-4 py-3 flex-1">
                <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                <input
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
              
              {/* Mobile Search Results Dropdown */}
              {showSearchResults && (
                <div 
                  ref={searchResultsRef}
                  className="absolute top-full mt-2 bg-white max-h-[200px] w-full overflow-y-auto flex flex-col gap-y-3 no-scrollbar shadow-lg rounded-lg border border-gray-200 z-50 left-0 right-0"
                >
                  {isSearching ? (
                    <div className="flex items-center justify-center p-4">
                      <div className="w-6 h-6 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin mr-2"></div>
                      <span className="text-gray-600">Searching...</span>
                    </div>
                  ) : searchResults.length > 0 ? (
                    searchResults.map((result) => (
                      <div 
                        className="flex items-center px-3 py-2 gap-x-3 hover:bg-gray-100 rounded-lg cursor-pointer transition-colors duration-150" 
                        onClick={handleResultClick} 
                        key={result.id}
                      >
                        <span className="bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center text-white font-medium text-sm">
                          {result.name.charAt(0).toUpperCase()}
                        </span>
                        <div className="flex flex-col flex-1 min-w-0">
                          <h1 className="font-medium text-gray-900 text-sm truncate">{result.name}</h1>
                          <div 
                            className="text-gray-600 text-xs mb-1 max-h-[30px] overflow-hidden line-clamp-2" 
                            dangerouslySetInnerHTML={{ __html: result.notes }}
                          />
                          <span className="text-xs text-gray-500">{formatDate(result.created_at)}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="flex items-center justify-center p-4 text-gray-500 text-sm text-center">
                      No results found
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Cards */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate={triggerAnimation ? "visible" : "hidden"}
              onAnimationStart={() => setIsAnimating(true)}
              onAnimationComplete={() => setIsAnimating(false)}
            >
              {contentItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer max-h-[210px] lg:max-h-[183px]"
                  variants={cardVariants}
                >
                
                  <div className="flex items-start justify-between mb-1 2xl:mb-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center`}
                      >
                        <Icon
                          icon={item.icon}
                          className={`w-6 h-6 ${item.iconColor} ${
                            item.icon === "mdi:filmstrip" ? "rotate-90" : ""
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-base 2xl:text-lg leading-tight">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-2 mt-1">
                          <Icon
                            icon="ph:globe-hemisphere-west-fill"
                            className="w-3 h-3 2xl:w-4 2xl:h-4 "
                            style={{ color: "rgba(0, 0, 0, 0.56)" }}
                          />
                          <span className="text-gray-500 text-xs 2xl:text-sm">
                            {item.timeAgo}
                          </span>
                        </div>
                      </div>
                    </div>
                    <img src={Right} alt="" />
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-[18px] text-xs 2xl:text-sm">
                    {item.description}
                    <span className="text-blue-300 hover:text-orange-600 font-medium text-sm transition-colors duration-200 pl-1">
                      See more...
                    </span>
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Explore;