import { useState, useEffect, useRef, useCallback } from "react";
import { Icon } from "@iconify/react";
import { debounce } from "lodash-es";
import { Environment } from "~/utils/config/environment.config";
import type { SearchFilters, SearchTypeEnum } from "~/http/search-api/type";

interface SearchBarProps {
  onSearch: (query: string, filters: SearchFilters) => void;
  isLoading?: boolean;
  categories?: any[];
  bgImage?: string;
  bgImageReversed?: string;
}

// Map API enum values → human-readable labels
const SEARCH_TYPE_LABELS: Record<SearchTypeEnum, string> = {
  individual_lists: "Lists",
  people_i_follow: "People I Follow",
  trending_now: "Trending Now",
};

const SEARCH_TYPE_OPTIONS: { value: SearchTypeEnum; label: string }[] = [
  { value: "individual_lists", label: "Lists" },
  { value: "people_i_follow", label: "People I Follow" },
  { value: "trending_now", label: "Trending Now" },
];

const SearchBar = ({
  onSearch,
  isLoading,
  categories,
  bgImage,
  bgImageReversed,
}: SearchBarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [locationQuery, setLocationQuery] = useState("San Francisco, CA");
  const [selectedLocation, setSelectedLocation] = useState<SearchFilters["location"] | null>(null);
  const [locationSuggestions, setLocationSuggestions] = useState<any[]>([]);
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const [showSearchTypeDropdown, setShowSearchTypeDropdown] = useState(false);
  const [showCategoryDropdown, setShowCategoryDropdown] = useState(false);
  const [searchType, setSearchType] = useState<SearchTypeEnum>("individual_lists");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedCategoryName, setSelectedCategoryName] = useState<string | null>(null);
  const [isLoadingLocations, setIsLoadingLocations] = useState(false);

  const locationRef = useRef<HTMLDivElement>(null);
  const searchTypeRef = useRef<HTMLDivElement>(null);
  const categoryRef = useRef<HTMLDivElement>(null);

  const mapboxToken = Environment.MAP_BOX_TOKEN;

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (locationRef.current && !locationRef.current.contains(event.target as Node))
        setShowLocationDropdown(false);
      if (searchTypeRef.current && !searchTypeRef.current.contains(event.target as Node))
        setShowSearchTypeDropdown(false);
      if (categoryRef.current && !categoryRef.current.contains(event.target as Node))
        setShowCategoryDropdown(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch location suggestions from Mapbox Geocoding API
  const fetchLocationSuggestions = async (query: string) => {
    if (!query || query.length < 2) {
      setLocationSuggestions([]);
      return;
    }
    setIsLoadingLocations(true);
    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
          query
        )}.json?access_token=${mapboxToken}&types=place,locality,neighborhood,address&limit=5`
      );
      const data = await response.json();
      if (data.features) setLocationSuggestions(data.features);
    } catch (error) {
      console.error("Error fetching location suggestions:", error);
    } finally {
      setIsLoadingLocations(false);
    }
  };

  const debouncedFetchLocations = useCallback(
    debounce((query: string) => fetchLocationSuggestions(query), 300),
    []
  );

  useEffect(() => {
    if (showLocationDropdown && locationQuery) {
      debouncedFetchLocations(locationQuery);
    } else {
      setLocationSuggestions([]);
    }
    return () => { debouncedFetchLocations.cancel(); };
  }, [locationQuery, showLocationDropdown, debouncedFetchLocations]);

  const handleLocationSelect = (feature: any) => {
    setLocationQuery(feature.place_name);
    setSelectedLocation({ name: feature.place_name, coordinates: feature.center });
    setShowLocationDropdown(false);
  };

  const handleUseCurrentLocation = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(
      async ({ coords: { latitude, longitude } }) => {
        try {
          const response = await fetch(
            `https://api.mapbox.com/geocoding/v5/mapbox.places/${longitude},${latitude}.json?access_token=${mapboxToken}&types=place,locality&limit=1`
          );
          const data = await response.json();
          if (data.features?.[0]) {
            const feature = data.features[0];
            setLocationQuery(feature.place_name);
            setSelectedLocation({ name: feature.place_name, coordinates: [longitude, latitude] });
            setShowLocationDropdown(false);
          }
        } catch (error) {
          console.error("Error reverse geocoding:", error);
        }
      },
      (error) => console.error("Error getting current location:", error)
    );
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    onSearch(searchQuery, {
      location: selectedLocation ?? undefined,
      searchType,
      categoryId: selectedCategory ?? undefined,
    });
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSearch();
  };

  return (
    <div className="bg-light py-8 px-3 sm:px-4 relative flex items-center justify-center h-fit lg:h-[196px]">
      {bgImage && (
        <img src={bgImage} alt="" className="absolute top-0 right-0 hidden xl:block h-[196px]" />
      )}
      {bgImageReversed && (
        <img src={bgImageReversed} alt="" className="absolute top-0 left-0 hidden xl:block h-[196px]" />
      )}

      <div className="w-full bg-white border border-gray-200 rounded-xl shadow-sm mx-auto lg:max-w-6xl relative z-10">
        <div className="flex flex-nowrap items-center divide-x divide-gray-200 rounded-xl  scrollbar-hide">
          {/* Search Input */}
          <div className="flex items-center flex-1 min-w-[120px] md:min-w-[220px] px-5 py-3.5 shrink-0">
            <Icon icon="ph:magnifying-glass" className="w-5 h-5 text-gray-400 mr-3 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Search lists"
              className="flex-1 outline-none text-sm sm:text-base text-gray-700 placeholder-gray-400 min-w-0"
            />
          </div>

          {/* Location Dropdown */}
          <div className="relative shrink-0 min-w-[120px] lg:min-w-[220px]" ref={locationRef}>
            <button
              onClick={() => {
                setShowLocationDropdown(!showLocationDropdown);
                setShowSearchTypeDropdown(false);
                setShowCategoryDropdown(false);
              }}
              className="flex items-center gap-2.5 px-5 py-3.5 text-gray-700 hover:bg-gray-50 transition-colors justify-between w-full"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon icon="ph:map-pin" className="w-5 h-5 text-gray-500 shrink-0" />
                <span className="text-sm sm:text-base truncate">{locationQuery}</span>
              </div>
            </button>

            {showLocationDropdown && (
              <div className="absolute top-full mt-2 left-0 w-[90vw] sm:w-[400px] max-w-[400px] bg-white rounded-xl shadow-2xl border border-gray-200 py-3 z-50 max-h-[400px] overflow-y-auto">
                <div className="px-4 pb-3 border-b border-gray-100">
                  <div className="relative">
                    <input
                      type="text"
                      value={locationQuery}
                      onChange={(e) => setLocationQuery(e.target.value)}
                      placeholder="Search for a location..."
                      className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500"
                      autoFocus
                    />
                    <button
                      onClick={() => setLocationQuery("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      <Icon icon="ph:x" className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleUseCurrentLocation}
                  className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 transition-colors text-left"
                >
                  <Icon icon="ph:crosshair" className="w-5 h-5 text-blue-500 shrink-0" />
                  <span className="text-sm font-medium text-blue-500">Current Location</span>
                </button>
                {isLoadingLocations && (
                  <div className="px-4 py-8 flex items-center justify-center">
                    <Icon icon="ph:spinner" className="w-6 h-6 text-orange-500 animate-spin" />
                  </div>
                )}
                {!isLoadingLocations && locationSuggestions.length > 0 && (
                  <div className="py-2">
                    {locationSuggestions.map((feature) => (
                      <button
                        key={feature.id}
                        onClick={() => handleLocationSelect(feature)}
                        className="w-full flex items-start gap-3 px-4 py-2.5 hover:bg-gray-50 transition-colors text-left"
                      >
                        <Icon icon="ph:map-pin" className="w-4 h-4 text-gray-400 shrink-0 mt-0.5" />
                        <span className="text-sm text-gray-700">{feature.place_name}</span>
                      </button>
                    ))}
                  </div>
                )}
                {!isLoadingLocations && locationQuery && locationSuggestions.length === 0 && (
                  <div className="px-4 py-8 text-center text-sm text-gray-500">
                    No locations found
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Search Type Dropdown */}
          <div className="relative shrink-0 min-w-[100px] lg:min-w-[140px]" ref={searchTypeRef}>
            <button
              onClick={() => {
                setShowSearchTypeDropdown(!showSearchTypeDropdown);
                setShowLocationDropdown(false);
                setShowCategoryDropdown(false);
              }}
              className="flex items-center gap-2.5 px-5 py-3.5 text-gray-700 hover:bg-gray-50 transition-colors justify-between w-full"
            >
              <span className="text-sm sm:text-base font-medium truncate">
                {SEARCH_TYPE_LABELS[searchType]}
              </span>
              <Icon
                icon="ph:caret-down"
                className={`w-5 h-5 text-gray-500 transition-transform ${showSearchTypeDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {showSearchTypeDropdown && (
              <div className="absolute top-full mt-2 left-0 w-[200px] bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50">
                {SEARCH_TYPE_OPTIONS.map(({ value, label }) => (
                  <button
                    key={value}
                    onClick={() => {
                      setSearchType(value);
                      setShowSearchTypeDropdown(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${
                      searchType === value ? "bg-orange-50" : ""
                    }`}
                  >
                    <span className={`text-sm font-medium ${searchType === value ? "text-orange-600" : "text-gray-700"}`}>
                      {label}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="relative shrink-0 min-w-[120px] min-w-40" ref={categoryRef}>
            <button
              onClick={() => {
                setShowCategoryDropdown(!showCategoryDropdown);
                setShowLocationDropdown(false);
                setShowSearchTypeDropdown(false);
              }}
              className="flex items-center gap-2.5 px-5 py-3.5 text-gray-700 hover:bg-gray-50 transition-colors justify-between w-full"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <Icon icon="ph:grid-four" className="w-5 h-5 text-gray-500 shrink-0" />
                <span className="text-sm sm:text-base truncate">
                  {selectedCategoryName || "Category"}
                </span>
              </div>
              <Icon
                icon="ph:caret-down"
                className={`w-5 h-5 text-gray-500 transition-transform ${showCategoryDropdown ? "rotate-180" : ""}`}
              />
            </button>

            {showCategoryDropdown && categories && (
              <div className="absolute top-full mt-2 right-0 w-[280px] bg-white rounded-xl shadow-2xl border border-gray-200 py-3 z-50 max-h-[500px] overflow-y-auto">
                <div className="px-4 pb-2 mb-2 border-b border-gray-100">
                  <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                    Categories
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedCategory(null);
                    setSelectedCategoryName(null);
                    setShowCategoryDropdown(false);
                  }}
                  className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${!selectedCategory ? "bg-orange-50" : ""}`}
                >
                  <span className={`text-sm ${!selectedCategory ? "text-orange-600 font-medium" : "text-gray-700"}`}>
                    All Categories
                  </span>
                </button>
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setSelectedCategoryName(category.name);
                      setShowCategoryDropdown(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left hover:bg-gray-50 transition-colors ${selectedCategory === category.id ? "bg-orange-50" : ""}`}
                  >
                    <span className={`text-sm ${selectedCategory === category.id ? "text-orange-600 font-medium" : "text-gray-700"}`}>
                      {category.name}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Search Button */}
          <button
            onClick={handleSearch}
            disabled={isLoading || !searchQuery.trim()}
            className={`px-4 sm:px-6 py-3.5 transition-colors shrink-0 rounded-xl ${
              isLoading || !searchQuery.trim()
                ? "bg-orange-300 cursor-not-allowed"
                : "bg-orange-500 hover:bg-orange-600"
            }`}
          >
            {isLoading ? (
              <Icon icon="ph:spinner" className="w-6 h-6 text-white animate-spin" />
            ) : (
              <Icon icon="ph:magnifying-glass-bold" className="w-6 h-6 text-white" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SearchBar;