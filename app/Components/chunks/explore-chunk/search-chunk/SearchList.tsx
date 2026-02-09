import { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import useSearch from "./useSearch";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";
import bg from "~/assets/illustrations/list-bg.svg";
import reversed from "~/assets/illustrations/list-bg-reversed.svg";
import mapboxgl from "mapbox-gl";
import type { ListItemDAO } from "~/http/list-api/types";
import { Environment } from "~/utils/config/environment.config";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";

const SearchList = () => {
  const navigate = useNavigate()
  const mapboxToken = Environment.MAP_BOX_TOKEN;
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBy, setSearchBy] = useState("All");
  const [showFilters, setShowFilters] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>([
    -73.9442, 40.7128,
  ]);
  const [mapZoom, setMapZoom] = useState(11);
  const [showSearchByDropdown, setShowSearchByDropdown] = useState(false);

  const searchByOptions = ["All", "Lists", "Users", "Businesses", "Locations"];
  const {
    searchedList,
    isLoading,
    error,
    hasSearched,
    search,
    clearSearch,
    updateFilters,
  } = useSearch({
    searchBy,
  });
  const handleFilterChange = (filterKey: string, value: string) => {
    updateFilters({ [filterKey]: value });
  };
  const [showMapView, setShowMapView] = useState(false);
  const [selectedList, setSelectedList] = useState<ListItemDAO | null>(null);

  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<any[]>([]);

  const length = searchedList?.length || 0;

  // Handle clear search
  const handleClearSearch = () => {
    setSearchQuery("");
    clearSearch();
    setSelectedList(null);
  };

  // Initialize map
  useEffect(() => {
    if (!showMapView || !hasSearched || !mapRef.current) return;
    
    if (mapInstanceRef.current) return;

    mapboxgl.accessToken = mapboxToken;

    try {
      mapInstanceRef.current = new mapboxgl.Map({
        container: mapRef.current,
        style: "mapbox://styles/mapbox/streets-v12",
        center: mapCenter,
        zoom: mapZoom,
      });

      mapInstanceRef.current.addControl(new mapboxgl.NavigationControl());
      
      // Save map center and zoom when they change
      mapInstanceRef.current.on('move', () => {
        if (mapInstanceRef.current) {
          const center = mapInstanceRef.current.getCenter();
          setMapCenter([center.lng, center.lat]);
          setMapZoom(mapInstanceRef.current.getZoom());
        }
      });
      
      mapInstanceRef.current.on('load', () => {
        console.log('Map loaded, adding markers...');
        addMarkersToMap();
      });
    } catch (error) {
      console.error("Error initializing map:", error);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
      }
    };
  }, [showMapView, hasSearched]);

  // Function to add markers to the map
  const addMarkersToMap = () => {
    if (!mapInstanceRef.current || !searchedList?.length) {
      console.log('Map not ready or no data');
      return;
    }

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current = [];
    
    console.log(`Adding ${searchedList.length} markers to map`);

    searchedList.forEach((list, index) => {
      try {
        // Check if location data exists
        if (!list.location?.longitude || !list.location?.latitude) {
          console.log(`Skipping ${list.name} - missing location data`);
          return;
        }

        console.log(`Creating marker ${index + 1} for ${list.name}`, {
          lng: list.location.longitude,
          lat: list.location.latitude,
        });

        const el = document.createElement("div");
        el.className = "custom-marker";
        el.style.cssText = `
          width: 36px;
          height: 36px;
          background-color: #f97316;
          border: 3px solid white;
          border-radius: 50%;
          cursor: pointer;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: bold;
          font-size: 13px;
          transition: transform 0.2s;
        `;
        el.textContent = (index + 1).toString();

        el.addEventListener("mouseenter", () => {
          el.style.transform = "scale(1.15)";
        });
        el.addEventListener("mouseleave", () => {
          el.style.transform = "scale(1)";
        });

        el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          console.log(`Marker ${index + 1} clicked for ${list.name}`);
          setSelectedList(list);
          
          // Smoothly fly to the marker
          if (mapInstanceRef.current) {
            const currentZoom = mapInstanceRef.current.getZoom();
            const targetZoom = Math.max(currentZoom, 14);
            
            mapInstanceRef.current.flyTo({
              center: [list.location.longitude, list.location.latitude],
              zoom: targetZoom,
              duration: 1000,
              essential: true
            });
          }
        });

        const marker = new mapboxgl.Marker({
          element: el,
          anchor: 'center'
        })
          .setLngLat([list.location.longitude, list.location.latitude])
          .addTo(mapInstanceRef.current!);

        markersRef.current.push(marker);
      } catch (error) {
        console.error(`Error creating marker for ${list.name}:`, error);
      }
    });

    // Fit bounds to show all markers - only do this on initial load
    if (searchedList.length > 0 && mapInstanceRef.current && !selectedList) {
      const bounds = new mapboxgl.LngLatBounds();
      let hasValidBounds = false;
      
      searchedList.forEach((list) => {
        if (list.location?.latitude && list.location?.longitude) {
          bounds.extend([list.location.longitude, list.location.latitude]);
          hasValidBounds = true;
        }
      });
      
      if (hasValidBounds) {
        try {
          mapInstanceRef.current.fitBounds(bounds, {
            padding: 100,
            maxZoom: 14,
            duration: 1000,
          });
          console.log('Bounds fitted successfully');
        } catch (error) {
          console.error("Error fitting bounds:", error);
        }
      } else {
        console.log('No valid bounds to fit');
      }
    }
  };

  // Update markers when searchedList changes
  useEffect(() => {
    if (!showMapView || !mapInstanceRef.current) {
      console.log('Map view not active or map not initialized');
      return;
    }
    
    if (!mapInstanceRef.current.loaded()) {
      console.log('Map not loaded yet, waiting for load event...');
      return;
    }
    
    console.log('Updating markers for new search results');
    addMarkersToMap();
  }, [searchedList, showMapView]);

  // Handle closing selected list
  const handleCloseSelectedList = () => {
    setSelectedList(null);
    if (mapInstanceRef.current) {
      mapInstanceRef.current.flyTo({
        center: mapCenter,
        zoom: mapZoom,
        duration: 1000
      });
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
      markersRef.current = [];
    };
  }, []);

  // Handle search
  const handleSearch = () => {
    if (searchQuery.trim()) {
      search(searchQuery, { searchBy });
    }
  };

  // Handle key press for search
  const handleKeyPress = (e: { key: string }) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  // Toggle map view
  const toggleMapView = () => {
    setShowMapView(!showMapView);
    setSelectedList(null);
  };

  // Filter options
  const filterOptions = [
    { id: "category", label: "Category", icon: "ph:grid-three" },
    { id: "location", label: "Location", icon: "ph:map-pin" },
    { id: "users", label: "Users you follow", icon: "ph:users" },
  ];

  return (
    <div className="">
      <div className="bg-light py-4 sm:py-6 md:py-8 px-3 sm:px-4 relative flex items-center justify-center h-fit lg:h-[196px]">
        <img
          src={bg}
          alt=""
          className="absolute top-0 right-0 hidden 2xl:block h-[196px]"
        />
        <img
          src={reversed}
          alt=""
          className="absolute top-0 left-0 hidden 2xl:block h-[196px]"
        />
        <div className="bg-white rounded-lg md:rounded-xl lg:rounded-2xl shadow-sm border border-gray-200 overflow-hidden mx-auto w-full lg:max-w-6xl">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0">
            {/* Search Input Section */}
            <div className="flex items-center flex-1 px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-4">
              <Icon
                icon="ph:magnifying-glass"
                className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5 lg:w-6 lg:h-6 text-gray-400 mr-1 sm:mr-2 lg:mr-3 flex-shrink-0"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search lists, users, businesses..."
                className="flex-1 outline-none text-xs sm:text-sm md:text-base lg:text-base text-gray-700 placeholder-gray-400 min-w-0"
              />
              {searchQuery && (
                <button
                  onClick={handleClearSearch}
                  className="ml-1 sm:ml-2 p-0.5 sm:p-1 text-gray-400 hover:text-gray-600 flex-shrink-0"
                >
                  <Icon icon="ph:x" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-4 lg:h-4" />
                </button>
              )}
            </div>

            {/* Search By Dropdown - Hidden on Mobile, shown on SM+ */}
            <div className="hidden sm:flex relative border-t sm:border-l sm:border-t-0 border-gray-200">
              <button
                onClick={() => setShowSearchByDropdown(!showSearchByDropdown)}
                className="flex items-center gap-1 md:gap-2 px-2 sm:px-3 md:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-4 text-gray-700 hover:bg-gray-50 text-xs md:text-sm lg:text-base whitespace-nowrap"
              >
                <span className="font-medium hidden md:inline">Search By</span>
                <span className="font-medium md:hidden text-xs">By</span>
                <Icon icon="ph:caret-down" className="w-3 h-3 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
              </button>

              {showSearchByDropdown && (
                <div className="absolute right-0 top-full mt-2 w-40 sm:w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-10">
                  {searchByOptions.map((option) => (
                    <button
                      key={option}
                      onClick={() => {
                        setSearchBy(option);
                        setShowSearchByDropdown(false);
                      }}
                      className={`w-full text-left px-3 sm:px-4 py-2 text-xs sm:text-sm hover:bg-gray-50 ${
                        searchBy === option
                          ? "bg-orange-50 text-orange-600"
                          : "text-gray-700"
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
              disabled={isLoading || !searchQuery.trim()}
              className={`${
                isLoading || !searchQuery.trim()
                  ? "bg-orange-300 cursor-not-allowed"
                  : "bg-orange-500 hover:bg-orange-600"
              } text-white px-2 sm:px-3 md:px-4 lg:px-8 py-2 sm:py-2.5 lg:py-4 flex items-center justify-center sm:justify-start gap-1 md:gap-2 font-medium transition-colors text-xs sm:text-sm lg:text-base border-t sm:border-l border-gray-200 sm:border-t-0`}
            >
              {isLoading ? (
                <>
                  <Icon icon="ph:spinner" className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 animate-spin flex-shrink-0" />
                  <span className="hidden sm:inline">Searching...</span>
                </>
              ) : (
                <>
                  <span className="hidden sm:inline">Search</span>
                  <Icon icon="ph:magnifying-glass-bold" className="w-3 h-3 sm:w-4 sm:h-4 md:w-5 md:h-5 lg:w-5 lg:h-5 flex-shrink-0" />
                </>
              )}
            </button>
          </div>

          {/* Mobile Search By Dropdown */}
          {showSearchByDropdown && (
            <div className="sm:hidden border-t border-gray-200 bg-gray-50">
              <div className="flex flex-wrap gap-1 p-2">
                {searchByOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => {
                      setSearchBy(option);
                      setShowSearchByDropdown(false);
                    }}
                    className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                      searchBy === option
                        ? "bg-orange-600 text-white"
                        : "bg-white text-gray-700 border border-gray-200"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20">
          <div className="flex items-center gap-3">
            <Icon icon="ph:spinner" className="w-8 h-8 text-orange-500 animate-spin" />
            <span className="text-lg text-gray-700">Searching...</span>
          </div>
          <p className="text-gray-500 mt-2">Please wait while we find your results</p>
        </div>
      )}
      {error && !isLoading && (
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <Icon icon="ph:warning-circle" className="w-16 h-16 text-red-500 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Search Error</h3>
          <p className="text-gray-500 mb-6 text-center max-w-md">{error}</p>
          <button
            onClick={handleSearch}
            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
          >
            <Icon icon="ph:arrow-clockwise" className="w-4 h-4" />
            Try Again
          </button>
        </div>
      )}

      {hasSearched && !isLoading && !error ? (
        <div className="px-[3%] mt-10">
          {/* Header with clear search option */}
          <div className="mb-6">
            <div className="flex flex-col lg:flex-row items-start justify-between mb-2">
              <div className="flex items-start lg:items-center gap-4">
                <div>
                  <h1 className="text-lg lg:text-3xl font-bold text-gray-900 mb-2 madimi-one-regular">
                    RESULTS ({length})
                  </h1>
                  <p className="text-gray-500">
                    All your search results are displayed here
                  </p>
                </div>
                {hasSearched && (
                  <button
                    onClick={handleClearSearch}
                    className="flex items-center gap-2 py-2 px-2 lg:px-4  text-xs lg:text-base text-nowrap bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    <Icon icon="ph:x" className="w-4 h-4" />
                    Clear Search
                  </button>
                )}
              </div>
              <div className="flex items-center gap-3 max-md:mt-3">
                {showFilters && (
                  <button
                    onClick={() => setShowFilters(false)}
                    className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    <Icon icon="ph:x" className="w-4 h-4" />
                    Clear Filters
                  </button>
                )}
                {!showFilters && (
                  <button
                    onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    <Icon icon="ph:funnel" className="w-4 h-4" />
                    Filter Results
                  </button>
                )}
                <button
                  onClick={toggleMapView}
                  className={`flex items-center gap-2  px-2 lg:px-4 py-2 text-xs lg:text-base rounded-lg font-medium transition-colors ${
                    showMapView
                      ? "bg-orange-600 text-white hover:bg-orange-700"
                      : "bg-orange-500 text-white hover:bg-orange-600"
                  }`}
                >
                  <Icon
                    icon={showMapView ? "ph:list" : "ph:map-trifold"}
                    className="w-4 h-4"
                  />
                  {showMapView ? "List View" : "Map View"}
                </button>
                <button className="flex items-center gap-2  px-2 lg:px-4 py-2 text-xs lg:text-base bg-black text-white rounded-lg" onClick={()=> navigate(PATHS.DASHBOARD.SMARTPICKS.url)}>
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
                <span className="text-sm font-medium text-gray-700">
                  Filter search result by:
                </span>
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

          {/* No Results State */}
          {length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No Results Found</h3>
              <p className="text-gray-500 mb-6">Try a different search term or adjust your filters</p>
              <button
                onClick={handleClearSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
              >
                <Icon icon="ph:x" className="w-4 h-4" />
                Clear Search
              </button>
            </div>
          ) : showMapView ? (
            <div className="flex flex-row-reverse gap-6 h-[calc(100vh-280px)]">
              {/* Map */}
              <div className="flex-1 relative rounded-xl overflow-hidden shadow-lg">
                <div
                  ref={mapRef}
                  className="w-full h-full bg-gray-200"
                  id="map-container"
                />

                {/* Selected List Overlay */}
                {selectedList && (
                  <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 max-w-md">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg">{selectedList.name}</h3>
                      <button
                        onClick={handleCloseSelectedList}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Icon icon="ph:x" className="w-5 h-5" />
                      </button>
                    </div>
                    <div
                      className="w-full h-fit text-gray-600 text-sm mb-2 tiptap-editor"
                      dangerouslySetInnerHTML={{ __html: selectedList.notes }}
                    />
                    {selectedList.location && (
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <Icon
                          icon="ph:map-pin"
                          className="w-4 h-4 text-orange-500"
                        />
                        <span>
                          {selectedList.location.city},{" "}
                          {selectedList.location.region}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* List Sidebar */}
              <div className="w-96 overflow-y-auto space-y-4">
                {searchedList?.map((card, index) => (
                  <ListCard
                    key={card.id}
                    title={card.name}
                    id={card.id}
                    published_at={card.created_at}
                    description={card.notes}
                    reactions={card.likes}
                    saves={card.saves}
                    shares={card.shared_with.length}
                    is_pinned={card.isPinned}
                    is_followed={card.account_is_followed}
                    location={card.location}
                    is_liked={card.is_liked}
                    is_saved={card.is_saved}
                    account={card.account}
                    category={card.category}
                    tags= {card.items}
                    personality_color={card.personality_color}
                  />
                ))}
              </div>
            </div>
          ) : (
            <CardGrid columns={3} gap={6}>
              {searchedList?.map((card) => (
                <ListCard
                  key={card.id}
                  title={card.name}
                  id={card.id}
                  published_at={card.created_at}
                  description={card.notes}
                  reactions={card.likes}
                  saves={card.saves}
                  shares={card.shared_with.length}
                  is_pinned={card.isPinned}
                  is_followed={card.account_is_followed}
                  location={card.location}
                  is_liked={card.is_liked}
                  is_saved={card.is_saved}
                  account={card.account}
                  category={card.category}
                  tags={card.items}
                  personality_color={card.personality_color}
                />
              ))}
            </CardGrid>
          )}
        </div>
      ) : !isLoading && !error && !hasSearched ? (
        <div className="flex flex-col items-center justify-center py-10">
          {/* <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-700 mb-2">Start Your Search</h3>
          <p className="text-gray-500">Enter a search term and click Search to see results</p> */}
        </div>
      ) : null}
    </div>
  );
};

export default SearchList;