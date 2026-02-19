// import { useState, useEffect, useRef } from "react";
// import { Icon } from "@iconify/react";
// import {useSearch, useUnifiedSearch} from "./useSearch";
// import ListCard from "~/Components/UI/ListCard";
// import CardGrid from "~/Components/UI/CardGrid";
// import SearchBar from "./SearchBar";
// import mapboxgl from "mapbox-gl";
// import bg from "~/assets/illustrations/list-bg.svg";
// import reversed from "~/assets/illustrations/list-bg-reversed.svg";
// import type { ListItemDAO } from "~/http/list-api/types";
// import { Environment } from "~/utils/config/environment.config";
// import { useNavigate } from "react-router";
// import { PATHS } from "~/router/path";
// import useSWR from "swr";
// import { SWRFetcher } from "~/utils/helpers/http-helpers";
// import homeService from "~/http/home-api/home.service";

// interface SearchFilters {
//   location?: {
//     name: string;
//     coordinates: [number, number];
//   };
//   searchType: "Lists" | "Creators" | "Business";
//   category?: string;
// }

// const SearchList = () => {
//   const navigate = useNavigate();
//   const mapboxToken = Environment.MAP_BOX_TOKEN;
//   const { data: categoriesData } = useSWR(
//     "homeService.fetchCategories",
//     SWRFetcher(() => homeService.fetchCategories())
//   );
//   const categories = categoriesData?.data;

//   const [currentFilters, setCurrentFilters] = useState<SearchFilters>({
//     searchType: "Lists",
//   });
//   const [showFilters, setShowFilters] = useState(false);
//   const [mapCenter, setMapCenter] = useState<[number, number]>([-73.9442, 40.7128]);
//   const [mapZoom, setMapZoom] = useState(11);
//   const [showMapView, setShowMapView] = useState(false);
//   const [selectedList, setSelectedList] = useState<ListItemDAO | null>(null);

//   const mapRef = useRef<HTMLDivElement | null>(null);
//   const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
//   const markersRef = useRef<any[]>([]);

//   const {
//     searchedList,
//     isLoading,
//     error,
//     hasSearched,
//     search,
//     clearSearch,
//     updateFilters,
//   } = useSearch({
//     searchBy: currentFilters.searchType,
//   });

//   const length = searchedList?.length || 0;

//   // Handle search from SearchBar
//   const handleSearch = (query: string, filters: SearchFilters) => {
//     setCurrentFilters(filters);
    
//     const searchOptions: any = {
//       searchBy: filters.searchType,
//     };

//     if (filters.location) {
//       searchOptions.location = filters.location.coordinates;
//     }

//     if (filters.category) {
//       searchOptions.category = filters.category;
//     }

//     search(query, searchOptions);
//   };

//   // Handle clear search
//   const handleClearSearch = () => {
//     clearSearch();
//     setSelectedList(null);
//     setCurrentFilters({ searchType: "Lists" });
//   };


//   useEffect(() => {
//     if (!showMapView || !hasSearched || !mapRef.current) return;
//     if (mapInstanceRef.current) return;

//     mapboxgl.accessToken = mapboxToken;

//     try {
//       mapInstanceRef.current = new mapboxgl.Map({
//         container: mapRef.current,
//         style: "mapbox://styles/mapbox/streets-v12",
//         center: mapCenter,
//         zoom: mapZoom,
//       });

//       mapInstanceRef.current.addControl(new mapboxgl.NavigationControl());

//       mapInstanceRef.current.on("move", () => {
//         if (mapInstanceRef.current) {
//           const center = mapInstanceRef.current.getCenter();
//           setMapCenter([center.lng, center.lat]);
//           setMapZoom(mapInstanceRef.current.getZoom());
//         }
//       });

//       mapInstanceRef.current.on("load", () => {
//         addMarkersToMap();
//       });
//     } catch (error) {
//       console.error("Error initializing map:", error);
//     }

//     return () => {
//       if (mapInstanceRef.current) {
//         mapInstanceRef.current.remove();
//         mapInstanceRef.current = null;
//         markersRef.current = [];
//       }
//     };
//   }, [showMapView, hasSearched]);

//   // Function to add markers to the map
//   const addMarkersToMap = () => {
//     if (!mapInstanceRef.current || !searchedList?.length) return;

//     // Clear existing markers
//     markersRef.current.forEach((marker) => marker.remove());
//     markersRef.current = [];

//     searchedList.forEach((list, index) => {
//       try {
//         if (!list.location?.longitude || !list.location?.latitude) return;

//         const el = document.createElement("div");
//         el.className = "custom-marker";
//         el.style.cssText = `
//           width: 36px;
//           height: 36px;
//           background-color: #f97316;
//           border: 3px solid white;
//           border-radius: 50%;
//           cursor: pointer;
//           box-shadow: 0 2px 8px rgba(0,0,0,0.3);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           font-weight: bold;
//           font-size: 13px;
//           transition: transform 0.2s;
//         `;
//         el.textContent = (index + 1).toString();

//         el.addEventListener("mouseenter", () => {
//           el.style.transform = "scale(1.15)";
//         });
//         el.addEventListener("mouseleave", () => {
//           el.style.transform = "scale(1)";
//         });

//         el.addEventListener("click", (e) => {
//           e.preventDefault();
//           e.stopPropagation();
//           setSelectedList(list);

//           if (mapInstanceRef.current) {
//             const currentZoom = mapInstanceRef.current.getZoom();
//             const targetZoom = Math.max(currentZoom, 14);

//             mapInstanceRef.current.flyTo({
//               center: [list.location.longitude, list.location.latitude],
//               zoom: targetZoom,
//               duration: 1000,
//               essential: true,
//             });
//           }
//         });

//         const marker = new mapboxgl.Marker({
//           element: el,
//           anchor: "center",
//         })
//           .setLngLat([list.location.longitude, list.location.latitude])
//           .addTo(mapInstanceRef.current!);

//         markersRef.current.push(marker);
//       } catch (error) {
//         console.error(`Error creating marker for ${list.name}:`, error);
//       }
//     });

//     // Fit bounds to show all markers
//     if (searchedList.length > 0 && mapInstanceRef.current && !selectedList) {
//       const bounds = new mapboxgl.LngLatBounds();
//       let hasValidBounds = false;

//       searchedList.forEach((list) => {
//         if (list.location?.latitude && list.location?.longitude) {
//           bounds.extend([list.location.longitude, list.location.latitude]);
//           hasValidBounds = true;
//         }
//       });

//       if (hasValidBounds) {
//         try {
//           mapInstanceRef.current.fitBounds(bounds, {
//             padding: 100,
//             maxZoom: 14,
//             duration: 1000,
//           });
//         } catch (error) {
//           console.error("Error fitting bounds:", error);
//         }
//       }
//     }
//   };

//   // Update markers when searchedList changes
//   useEffect(() => {
//     if (!showMapView || !mapInstanceRef.current) return;
//     if (!mapInstanceRef.current.loaded()) return;
//     addMarkersToMap();
//   }, [searchedList, showMapView]);

//   // Handle closing selected list
//   const handleCloseSelectedList = () => {
//     setSelectedList(null);
//     if (mapInstanceRef.current) {
//       mapInstanceRef.current.flyTo({
//         center: mapCenter,
//         zoom: mapZoom,
//         duration: 1000,
//       });
//     }
//   };

//   // Cleanup on unmount
//   useEffect(() => {
//     return () => {
//       if (mapInstanceRef.current) {
//         mapInstanceRef.current.remove();
//         mapInstanceRef.current = null;
//       }
//       markersRef.current = [];
//     };
//   }, []);

//   // Toggle map view
//   const toggleMapView = () => {
//     setShowMapView(!showMapView);
//     setSelectedList(null);
//   };

//   return (
//     <div className="min-h-fit bg-gray-50">
//       <div className="">
//         <div className="">
//           <SearchBar
//             onSearch={handleSearch}
//             isLoading={isLoading}
//             categories={categories}
//             bgImage={bg}
//             bgImageReversed={reversed}
//           />
//         </div>
//       </div>

//       {/* Loading State */}
//       {isLoading && (
//         <div className="flex flex-col items-center justify-center py-20">
//           <div className="flex items-center gap-3">
//             <Icon icon="ph:spinner" className="w-8 h-8 text-orange-500 animate-spin" />
//             <span className="text-lg text-gray-700">Searching...</span>
//           </div>
//           <p className="text-gray-500 mt-2">Please wait while we find your results</p>
//         </div>
//       )}

//       {/* Error State */}
//       {error && !isLoading && (
//         <div className="flex flex-col items-center justify-center py-20 px-4">
//           <Icon icon="ph:warning-circle" className="w-16 h-16 text-red-500 mb-4" />
//           <h3 className="text-xl font-semibold text-gray-700 mb-2">Search Error</h3>
//           <p className="text-gray-500 mb-6 text-center max-w-md">{error}</p>
//         </div>
//       )}

//       {/* Results */}
//       {hasSearched && !isLoading && !error && (
//         <div className="px-[3%] mt-10">
//           {/* Header */}
//           <div className="mb-6">
//             <div className="flex flex-col lg:flex-row items-start justify-between mb-2">
//               <div className="flex items-start lg:items-center gap-4">
//                 <div>
//                   <h1 className="text-lg lg:text-3xl font-bold text-gray-900 mb-2 madimi-one-regular">
//                     RESULTS ({length})
//                   </h1>
//                   <p className="text-gray-500">All your search results are displayed here</p>
//                 </div>
//                 <button
//                   onClick={handleClearSearch}
//                   className="flex items-center gap-2 py-2 px-2 lg:px-4 text-xs lg:text-base text-nowrap bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
//                 >
//                   <Icon icon="ph:x" className="w-4 h-4" />
//                   Clear Search
//                 </button>
//               </div>

//               <div className="flex items-center gap-3 max-md:mt-3">
//                 {showFilters && (
//                   <button
//                     onClick={() => setShowFilters(false)}
//                     className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
//                   >
//                     <Icon icon="ph:x" className="w-4 h-4" />
//                     Clear Filters
//                   </button>
//                 )}
//                 {!showFilters && (
//                   <button
//                     onClick={() => setShowFilters(true)}
//                     className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
//                   >
//                     <Icon icon="ph:funnel" className="w-4 h-4" />
//                     Filter Results
//                   </button>
//                 )}
//                 <button
//                   onClick={toggleMapView}
//                   className={`flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base rounded-lg font-medium transition-colors ${
//                     showMapView
//                       ? "bg-orange-600 text-white hover:bg-orange-700"
//                       : "bg-orange-500 text-white hover:bg-orange-600"
//                   }`}
//                 >
//                   <Icon icon={showMapView ? "ph:list" : "ph:map-trifold"} className="w-4 h-4" />
//                   {showMapView ? "List View" : "Map View"}
//                 </button>
//                 <button
//                   className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-black text-white rounded-lg"
//                   onClick={() => navigate(PATHS.DASHBOARD.SMARTPICKS.url)}
//                 >
//                   <Icon icon="ph:sparkle" className="w-4 h-4" />
//                   Try Smart Picks
//                 </button>
//               </div>
//             </div>
//           </div>

//           {/* No Results State */}
//           {length === 0 ? (
//             <div className="flex flex-col items-center justify-center py-20">
//               <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
//               <h3 className="text-xl font-semibold text-gray-700 mb-2">No Results Found</h3>
//               <p className="text-gray-500 mb-6">
//                 Try a different search term or adjust your filters
//               </p>
//               <button
//                 onClick={handleClearSearch}
//                 className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
//               >
//                 <Icon icon="ph:x" className="w-4 h-4" />
//                 Clear Search
//               </button>
//             </div>
//           ) : showMapView ? (
//             <div className="flex flex-row-reverse gap-6 h-[calc(100vh-280px)]">
//               {/* Map */}
//               <div className="flex-1 relative rounded-xl overflow-hidden shadow-lg">
//                 <div ref={mapRef} className="w-full h-full bg-gray-200" id="map-container" />

//                 {/* Selected List Overlay */}
//                 {selectedList && (
//                   <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 max-w-md">
//                     <div className="flex items-center justify-between mb-2">
//                       <h3 className="font-bold text-lg">{selectedList.name}</h3>
//                       <button
//                         onClick={handleCloseSelectedList}
//                         className="text-gray-400 hover:text-gray-600"
//                       >
//                         <Icon icon="ph:x" className="w-5 h-5" />
//                       </button>
//                     </div>
//                     <div
//                       className="w-full h-fit text-gray-600 text-sm mb-2 tiptap-editor"
//                       dangerouslySetInnerHTML={{ __html: selectedList.notes }}
//                     />
//                     {selectedList.location && (
//                       <div className="flex items-center gap-2 text-sm text-gray-500">
//                         <Icon icon="ph:map-pin" className="w-4 h-4 text-orange-500" />
//                         <span>
//                           {selectedList.location.city}, {selectedList.location.region}
//                         </span>
//                       </div>
//                     )}
//                   </div>
//                 )}
//               </div>

//               {/* List Sidebar */}
//               <div className="w-96 overflow-y-auto space-y-4">
//                 {searchedList?.map((card) => (
//                   <ListCard
//                     key={card.id}
//                     title={card.name}
//                     id={card.id}
//                     published_at={card.created_at}
//                     description={card.notes}
//                     reactions={card.likes}
//                     saves={card.saves}
//                     shares={card.shared_with.length}
//                     is_pinned={card.isPinned}
//                     is_followed={card.account_is_followed}
//                     location={card.location}
//                     is_liked={card.is_liked}
//                     is_saved={card.is_saved}
//                     account={card.account}
//                     category={card.category}
//                     tags={card.items}
//                     personality_color={card.personality_color}
//                   />
//                 ))}
//               </div>
//             </div>
//           ) : (
//             <CardGrid columns={3} gap={6}>
//               {searchedList?.map((card) => (
//                 <ListCard
//                   key={card.id}
//                   title={card.name}
//                   id={card.id}
//                   published_at={card.created_at}
//                   description={card.notes}
//                   reactions={card.likes}
//                   saves={card.saves}
//                   shares={card.shared_with.length}
//                   is_pinned={card.isPinned}
//                   is_followed={card.account_is_followed}
//                   location={card.location}
//                   is_liked={card.is_liked}
//                   is_saved={card.is_saved}
//                   account={card.account}
//                   category={card.category}
//                   tags={card.items}
//                   personality_color={card.personality_color}
//                 />
//               ))}
//             </CardGrid>
//           )}
//         </div>
//       )}
//     </div>
//   );
// };

// export default SearchList;


import { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import { useUnifiedSearch } from "./useSearch";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";
import SearchBar from "./SearchBar";
import SearchCreator from "~/Components/UI/SearchCard";
import mapboxgl from "mapbox-gl";
import bg from "~/assets/illustrations/list-bg.svg";
import reversed from "~/assets/illustrations/list-bg-reversed.svg";
import type { ListItemDAO } from "~/http/list-api/types";
import { Environment } from "~/utils/config/environment.config";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";
import useSWR from "swr";
import { SWRFetcher } from "~/utils/helpers/http-helpers";
import homeService from "~/http/home-api/home.service";
import type { SearchFilters, SearchTypeEnum } from "~/http/search-api/type";

const TABS = ["Lists", "People", "Business"] as const;
type Tab = (typeof TABS)[number];

const TAB_TO_API_TYPE: Record<Tab, SearchTypeEnum> = {
  Lists: "individual_lists",
  People: "people_i_follow",
  Business: "trending_now",
};

const SearchList = () => {
  const navigate = useNavigate();
  const mapboxToken = Environment.MAP_BOX_TOKEN;
  const { data: categoriesData } = useSWR(
    "homeService.fetchCategories",
    SWRFetcher(() => homeService.fetchCategories())
  );
  const categories = categoriesData?.data;

  const [currentFilters, setCurrentFilters] = useState<SearchFilters>({
    searchType: "individual_lists",
  });
  const [lastQuery, setLastQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const [mapCenter, setMapCenter] = useState<[number, number]>([-73.9442, 40.7128]);
  const [mapZoom, setMapZoom] = useState(11);
  const [showMapView, setShowMapView] = useState(false);
  const [selectedList, setSelectedList] = useState<ListItemDAO | null>(null);
  const [activeTab, setActiveTab] = useState<Tab>("Lists");

  const mapRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<mapboxgl.Map | null>(null);
  const markersRef = useRef<any[]>([]);

  const { results: searchResults, isLoading, error, hasSearched, search, clearSearch } =
    useUnifiedSearch();

  const searchedLists: ListItemDAO[] = (searchResults as any)?.lists ?? [];
  const searchedPeople: any[] = (searchResults as any)?.people ?? [];
  const searchedBusiness: any[] = (searchResults as any)?.business ?? [];

  const tabCounts: Record<Tab, number> = {
    Lists: searchedLists.length,
    People: searchedPeople.length,
    Business: searchedBusiness.length,
  };

  const totalLength = searchedLists.length + searchedPeople.length + searchedBusiness.length;

  useEffect(() => {
    if (!hasSearched) return;
    if (searchedLists.length > 0) return setActiveTab("Lists");
    if (searchedPeople.length > 0) return setActiveTab("People");
    if (searchedBusiness.length > 0) return setActiveTab("Business");
  }, [hasSearched, searchedLists.length, searchedPeople.length, searchedBusiness.length]);

  // SearchBar now passes the same SearchFilters type — no mapping needed
  const handleSearch = (query: string, filters: SearchFilters) => {
    setCurrentFilters(filters);
    setLastQuery(query);
    search({
      query,
      type: filters.searchType,
      categoryId: filters.categoryId,
      longitude: filters.location?.coordinates[0],
      latitude: filters.location?.coordinates[1],
    });
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setSelectedList(null);
    if (hasSearched) {
      search({
        query: lastQuery,
        type: TAB_TO_API_TYPE[tab],
        categoryId: currentFilters.categoryId,
        longitude: currentFilters.location?.coordinates[0],
        latitude: currentFilters.location?.coordinates[1],
      });
    }
  };

  const handleClearSearch = () => {
    clearSearch();
    setSelectedList(null);
    setLastQuery("");
    setCurrentFilters({ searchType: "individual_lists" });
    setActiveTab("Lists");
  };

  // ─── Map logic ────────────────────────────────────────────────────────────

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
      mapInstanceRef.current.on("move", () => {
        if (mapInstanceRef.current) {
          const center = mapInstanceRef.current.getCenter();
          setMapCenter([center.lng, center.lat]);
          setMapZoom(mapInstanceRef.current.getZoom());
        }
      });
      mapInstanceRef.current.on("load", () => addMarkersToMap());
    } catch (err) {
      console.error("Error initializing map:", err);
    }
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
        markersRef.current = [];
      }
    };
  }, [showMapView, hasSearched]);

  const addMarkersToMap = () => {
    if (!mapInstanceRef.current || !searchedLists.length) return;
    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    searchedLists.forEach((list, index) => {
      try {
        if (!list.location?.longitude || !list.location?.latitude) return;
        const el = document.createElement("div");
        el.className = "custom-marker";
        el.style.cssText = `
          width:36px;height:36px;background-color:#f97316;border:3px solid white;
          border-radius:50%;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,0.3);
          display:flex;align-items:center;justify-content:center;color:white;
          font-weight:bold;font-size:13px;transition:transform 0.2s;
        `;
        el.textContent = (index + 1).toString();
        el.addEventListener("mouseenter", () => { el.style.transform = "scale(1.15)"; });
        el.addEventListener("mouseleave", () => { el.style.transform = "scale(1)"; });
        el.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          setSelectedList(list);
          mapInstanceRef.current?.flyTo({
            center: [list.location.longitude, list.location.latitude],
            zoom: Math.max(mapInstanceRef.current.getZoom(), 14),
            duration: 1000,
            essential: true,
          });
        });
        const marker = new mapboxgl.Marker({ element: el, anchor: "center" })
          .setLngLat([list.location.longitude, list.location.latitude])
          .addTo(mapInstanceRef.current!);
        markersRef.current.push(marker);
      } catch (err) {
        console.error(`Error creating marker for ${list.name}:`, err);
      }
    });

    if (searchedLists.length > 0 && mapInstanceRef.current && !selectedList) {
      const bounds = new mapboxgl.LngLatBounds();
      let hasValidBounds = false;
      searchedLists.forEach((list) => {
        if (list.location?.latitude && list.location?.longitude) {
          bounds.extend([list.location.longitude, list.location.latitude]);
          hasValidBounds = true;
        }
      });
      if (hasValidBounds) {
        try {
          mapInstanceRef.current.fitBounds(bounds, { padding: 100, maxZoom: 14, duration: 1000 });
        } catch (err) {
          console.error("Error fitting bounds:", err);
        }
      }
    }
  };

  useEffect(() => {
    if (!showMapView || !mapInstanceRef.current?.loaded()) return;
    addMarkersToMap();
  }, [searchedLists, showMapView]);

  const handleCloseSelectedList = () => {
    setSelectedList(null);
    mapInstanceRef.current?.flyTo({ center: mapCenter, zoom: mapZoom, duration: 1000 });
  };

  useEffect(() => {
    return () => {
      mapInstanceRef.current?.remove();
      mapInstanceRef.current = null;
      markersRef.current = [];
    };
  }, []);

  const toggleMapView = () => {
    setShowMapView((v) => !v);
    setSelectedList(null);
  };

  // ─── Render helpers ───────────────────────────────────────────────────────

  const renderPeopleGrid = () => (
    <CardGrid columns={3} gap={6}>
      {searchedPeople.map((person) => (
        <SearchCreator
          key={person.id}
          id={person.id}
          name={person.name}
          avatar={person.profile_image_url}
          followers={person.followers_count ?? 0}
          is_followed={person.account_is_followed ?? false}
          entityType="people"
        />
      ))}
    </CardGrid>
  );

  const renderBusinessGrid = () => (
    <CardGrid columns={3} gap={6}>
      {searchedBusiness.map((biz) => (
        <SearchCreator
          key={biz.id}
          id={biz.id}
          name={biz.name}
          avatar={biz.logo}
          entityType="business"
          businessType={biz.business_type}
          location={biz.location}
          contactEmail={biz.contact_email}
          status={biz.status}
        />
      ))}
    </CardGrid>
  );

  const renderListsContent = () =>
    showMapView ? (
      <div className="flex flex-row-reverse gap-6 h-[calc(100vh-280px)]">
        <div className="flex-1 relative rounded-xl overflow-hidden shadow-lg">
          <div ref={mapRef} className="w-full h-full bg-gray-200" id="map-container" />
          {selectedList && (
            <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 max-w-md">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg">{selectedList.name}</h3>
                <button onClick={handleCloseSelectedList} className="text-gray-400 hover:text-gray-600">
                  <Icon icon="ph:x" className="w-5 h-5" />
                </button>
              </div>
              <div
                className="w-full h-fit text-gray-600 text-sm mb-2 tiptap-editor"
                dangerouslySetInnerHTML={{ __html: selectedList.notes }}
              />
              {selectedList.location && (
                <div className="flex items-center gap-2 text-sm text-gray-500">
                  <Icon icon="ph:map-pin" className="w-4 h-4 text-orange-500" />
                  <span>{selectedList.location.city}, {selectedList.location.region}</span>
                </div>
              )}
            </div>
          )}
        </div>
        <div className="w-96 overflow-y-auto space-y-4">
          {searchedLists.map((card) => (
            <ListCard key={card.id} title={card.name} id={card.id} published_at={card.created_at}
              description={card.notes} reactions={card.likes} saves={card.saves}
              shares={card.shared_with.length} is_pinned={card.isPinned}
              is_followed={card.account_is_followed} location={card.location}
              is_liked={card.is_liked} is_saved={card.is_saved} account={card.account}
              category={card.category} tags={card.items} personality_color={card.personality_color} />
          ))}
        </div>
      </div>
    ) : (
      <CardGrid columns={3} gap={6}>
        {searchedLists.map((card) => (
          <ListCard key={card.id} title={card.name} id={card.id} published_at={card.created_at}
            description={card.notes} reactions={card.likes} saves={card.saves}
            shares={card.shared_with.length} is_pinned={card.isPinned}
            is_followed={card.account_is_followed} location={card.location}
            is_liked={card.is_liked} is_saved={card.is_saved} account={card.account}
            category={card.category} tags={card.items} personality_color={card.personality_color} />
        ))}
      </CardGrid>
    );

  const renderActiveTab = () => {
    if (activeTab === "People") return renderPeopleGrid();
    if (activeTab === "Business") return renderBusinessGrid();
    return renderListsContent();
  };

  // ─── JSX ─────────────────────────────────────────────────────────────────

  return (
    <div className="min-h-fit bg-gray-50">
      <SearchBar
        onSearch={handleSearch}
        isLoading={isLoading}
        categories={categories}
        bgImage={bg}
        bgImageReversed={reversed}
      />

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
        </div>
      )}

      {hasSearched && !isLoading && !error && (
        <div className="px-[3%] mt-10">
          <div className="mb-6">
            <div className="flex flex-col lg:flex-row items-start justify-between mb-4">
              <div className="flex items-start lg:items-center gap-4">
                <div>
                  <h1 className="text-lg lg:text-3xl font-bold text-gray-900 mb-2 madimi-one-regular">
                    RESULTS ({totalLength})
                  </h1>
                  <p className="text-gray-500">All your search results are displayed here</p>
                </div>
                <button
                  onClick={handleClearSearch}
                  className="flex items-center gap-2 py-2 px-2 lg:px-4 text-xs lg:text-base text-nowrap bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                >
                  <Icon icon="ph:x" className="w-4 h-4" />
                  Clear Search
                </button>
              </div>

              <div className="flex items-center gap-3 max-md:mt-3">
                {showFilters ? (
                  <button onClick={() => setShowFilters(false)}
                    className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    <Icon icon="ph:x" className="w-4 h-4" /> Clear Filters
                  </button>
                ) : (
                  <button onClick={() => setShowFilters(true)}
                    className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50"
                  >
                    <Icon icon="ph:funnel" className="w-4 h-4" /> Filter Results
                  </button>
                )}
                {activeTab === "Lists" && (
                  <button onClick={toggleMapView}
                    className={`flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base rounded-lg font-medium transition-colors ${
                      showMapView ? "bg-orange-600 text-white hover:bg-orange-700" : "bg-orange-500 text-white hover:bg-orange-600"
                    }`}
                  >
                    <Icon icon={showMapView ? "ph:list" : "ph:map-trifold"} className="w-4 h-4" />
                    {showMapView ? "List View" : "Map View"}
                  </button>
                )}
                <button
                  className="flex items-center gap-2 px-2 lg:px-4 py-2 text-xs lg:text-base bg-black text-white rounded-lg"
                  onClick={() => navigate(PATHS.DASHBOARD.SMARTPICKS.url)}
                >
                  <Icon icon="ph:sparkle" className="w-4 h-4" /> Try Smart Picks
                </button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex items-center gap-1 border-b border-gray-200">
              {TABS.map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`flex items-center gap-2 px-4 py-2.5 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab
                      ? "border-orange-500 text-orange-600"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  {tab}
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab ? "bg-orange-100 text-orange-600" : "bg-gray-100 text-gray-500"
                  }`}>
                    {tabCounts[tab]}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {tabCounts[activeTab] === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <Icon icon="ph:magnifying-glass" className="w-24 h-24 text-gray-300 mb-4" />
              <h3 className="text-xl font-semibold text-gray-700 mb-2">No {activeTab} Found</h3>
              <p className="text-gray-500 mb-6">Try a different search term or adjust your filters</p>
              <button onClick={handleClearSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg flex items-center gap-2"
              >
                <Icon icon="ph:x" className="w-4 h-4" /> Clear Search
              </button>
            </div>
          ) : (
            renderActiveTab()
          )}
        </div>
      )}
    </div>
  );
};

export default SearchList;