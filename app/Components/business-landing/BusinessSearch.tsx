import React, { useState, useEffect, useRef } from "react";
import { Icon } from "@iconify/react";
import Herom from "~/assets/images/BusinessHero.png";
import one from "~/assets/images/user-one.png";
import two from "~/assets/images/user-two.png";
import mapboxgl from "mapbox-gl"
import three from "~/assets/images/user-three.png";
import useBusiness from "./useBusiness";

// Types
interface BusinessLocation {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface Business {
  id: string;
  name: string;
  location: BusinessLocation;
  status: string;
  business_type: string;
  contact_email: string;
  phone_number: string;
  logo: string;
  saved?: number;
}

// Declare Mapbox types
declare global {
  interface Window {
    mapboxgl?: any;
  }
}

// Mock data for demonstration
// const mockBusinesses: Business[] = [
//   {
//     id: "1",
//     name: "Bean There Coffee Shop",
//     location: {
//       city: "Downtown",
//       region: "NY",
//       country: "USA",
//       latitude: 40.7128,
//       longitude: -74.006,
//     },
//     status: "Claimed",
//     business_type: "Coffee Shop",
//     contact_email: "contact@beanthere.com",
//     phone_number: "(555) 123-4567",
//     logo: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=100&h=100&fit=crop",
//     address: "123 Main Street, Downtown, NY 10001",
//     saved: 99,
//   },
//   {
//     id: "2",
//     name: "Urban Roast Coffee",
//     location: {
//       city: "Midtown",
//       region: "NY",
//       country: "USA",
//       latitude: 40.7228,
//       longitude: -74.016,
//     },
//     status: "Unclaimed",
//     business_type: "Coffee Shop",
//     contact_email: "info@urbanroast.com",
//     phone_number: "(555) 987-6543",
//     logo: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=100&h=100&fit=crop",
//     address: "456 Park Avenue, Midtown, NY 10022",
//     saved: 67,
//   },
//   {
//     id: "3",
//     name: "Morning Brew Cafe",
//     location: {
//       city: "Uptown",
//       region: "NY",
//       country: "USA",
//       latitude: 40.7328,
//       longitude: -74.026,
//     },
//     status: "Unclaimed",
//     business_type: "Coffee Shop",
//     contact_email: "hello@morningbrew.com",
//     phone_number: "(555) 456-7890",
//     logo: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?w=100&h=100&fit=crop",
//     address: "789 Broadway, Uptown, NY 10003",
//     saved: 123,
//   },
// ];

const BusinessSearchMap = () => {
  const [searchQuery, setSearchQuery] = useState<string>("");
    const [searchBy, setSearchBy] = useState('All');
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [selectedBusiness, setSelectedBusiness] = useState<Business | null>(
    null
  );
    const searchByOptions = ['All', 'Lists', 'Users', 'Businesses', 'Locations'];
      const { searchedBusiness, isLoading, error, hasSearched, search, clearSearch, updateFilters } = useBusiness({
    searchBy,
  });
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<any>(null);
  const markersRef = useRef<any[]>([]);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      mapboxgl &&
      mapRef.current &&
      !mapInstanceRef.current
    ) {
      try {
        mapboxgl.accessToken =
          "REPLACE_WITH_VITE_MAPBOX_TOKEN"; // Replace with your token

        mapInstanceRef.current = new window.mapboxgl.Map({
          container: mapRef.current,
          style: "mapbox://styles/mapbox/streets-v12",
          center: [-74.006, 40.7128],
          zoom: 12,
        });

        // Add navigation controls
        mapInstanceRef.current.addControl(
          new window.mapboxgl.NavigationControl()
        );
      } catch (error) {
        console.error("Error initializing map:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (mapInstanceRef.current && businesses.length > 0 && window.mapboxgl) {
      markersRef.current.forEach((marker: any) => {
        if (marker && marker.remove) {
          marker.remove();
        }
      });
      markersRef.current = [];
      businesses.forEach((business: Business, index: number) => {
        try {
          const el = document.createElement("div");
          el.className = "custom-marker";
          el.style.cssText = `
            width: 40px;
            height: 40px;
            background-color: ${business.status === "Claimed" ? "#14b8a6" : "#f97316"};
            border: 3px solid white;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 14px;
            user-select: none;
          `;
          el.textContent = (index + 1).toString();

          const marker = new window.mapboxgl.Marker(el)
            .setLngLat([
              business.location.longitude,
              business.location.latitude,
            ])
            .addTo(mapInstanceRef.current);

          el.addEventListener("click", (e: MouseEvent) => {
            e.stopPropagation();
            setSelectedBusiness(business);
          });

          markersRef.current.push(marker);
        } catch (error) {
          console.error("Error creating marker:", error);
        }
      });
      try {
        const bounds = new window.mapboxgl.LngLatBounds();
        businesses.forEach((business: Business) => {
          bounds.extend([
            business.location.longitude,
            business.location.latitude,
          ]);
        });
        mapInstanceRef.current.fitBounds(bounds, { padding: 100, maxZoom: 15 });
      } catch (error) {
        console.error("Error fitting bounds:", error);
      }
    }
  }, [businesses]);

    const handleSearch = () => {
    if (searchQuery.trim()) {
      search(searchQuery, { searchBy });
    }
  };
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleBackToSearch = () => {
    setShowResults(false);
    setSearchQuery("");
    setBusinesses([]);
    setSelectedBusiness(null);
  };

  return (
    <div className="lg:min-h-screen bg-white">
      <div className="max-w-screen-2xl mx-auto w-[85%] md:w-11/12">
        {/* Hero Section */}
        <div className="mb-8 animate-fade-in flex flex-col lg:flex-row items-start justify-between">
          <h1 className="text-[40px] md:text-6xl lg:text-7xl font-extrabold mb-6 md:mb-8 leading-tight">
            Put Your Business on the
            <br />
            Map with MyList
          </h1>
          <div
            className=" bg-white hidden  lg:flex flex-col items-start gap-4 z-10 mt-10 animate-fade-in"
            style={{ animationDelay: "600ms" }}
          >
            <div className="">
              <p className="text-sm text-gray-600">
                100 people added your business to their list
              </p>
            </div>
            <div className="flex items-center">
              <div className="flex -space-x-2">
                <img
                  src={one}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <img
                  src={two}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
                <img
                  src={three}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-white"
                />
              </div>
              <div>
                <p className="font-semibold">Best Solo Cafes</p>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Icon
                    icon="mdi:map-marker"
                    width={14}
                    height={14}
                    className="text-orange-500"
                  />
                  <span>in Osaka</span>
                </div>
              </div>
            </div>
          </div>
          <div
            className=" md:hidden block py-4 max-w-xs md:max-w-md animate-fade-in"
            style={{ animationDelay: "800ms" }}
          >
            <div className="flex items-start gap-3">
              <p className="text-xs md:text-sm text-gray-700">
                See how users are engaging with your brand <br /> and create lists to
                attract more attention.
              </p>
            </div>
          </div>
          <div className="md:hidden flex items-center bg-white rounded-lg shadow-lg overflow-hidden pr-4">
            <div className="flex items-center pl-4 py-3 flex-1">
              <Icon icon="ion:search-outline" width="20.44" height="20.44" />
              <input
                type="text"
                placeholder="Explore Businesses"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={handleKeyPress}
                className="w-full text-xs text-gray-700 placeholder-gray-400 placeholder:pl-2 bg-transparent outline-none font-light"
              />
            </div>
            <button
              onClick={handleSearch}
               disabled={isLoading || !searchQuery.trim()}
              className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-2 rounded-lg text-[9px] font-medium transition-colors duration-200"
            >
              Search
            </button>
          </div>
        </div>

        {/* Feature Card */}
        <div
          className="relative hidden lg:block animate-slide-up"
          style={{ animationDelay: "200ms" }}
        >
          {/* Main Card */}
          <div className="bg-white rounded-3xl  overflow-hidden">
            {/* Hero Image */}
            <div className="relative h-64 md:h-fit overflow-hidden">
              <img
                src={Herom}
                alt="Aerial view"
                className="w-full h-full object-cover"
                loading="lazy"
              />

              <div
                className="absolute top-0 left-1/2 px-4 md:px-6 hidden md:block animate-fade-in"
                style={{ animationDelay: "800ms" }}
              >
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10  flex items-center justify-center shrink-0">
                    <Icon
                      icon="f7:sparkles"
                      width={56}
                      height={56}
                      className="text-orange-500 rotate-90 font-bold"
                    />
                  </div>
                  <p className="text-sm md:text-lg text-gray-700">
                    See how users are engaging with your brand and create lists
                    to <br />
                    attract more attention.
                  </p>
                </div>
              </div>
            </div>

            {/* Search Bar */}
            <div className="p-6 md:p-8 -mt-32 relative z-10">
              <div className="bg-white rounded-2xl shadow-xl flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                <div className="flex-1 flex items-center gap-3 px-4 py-3 rounded-lg">
                  <Icon
                    icon="mdi:magnify"
                    width={20}
                    height={20}
                    className="text-gray-400"
                  />
                  <input
                    type="text"
                    placeholder="Search businesses by name, location, or type..."
                    value={searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setSearchQuery(e.target.value)
                    }
                    onKeyPress={handleKeyPress}
                    className="flex-1 outline-none text-base w-full bg-transparent"
                  />
                </div>

                <div className="flex items-center gap-2 px-4 py-3 border-l border-gray-200 ">
                  <span className="text-gray-600 text-sm">Search By</span>
                  <Icon
                    icon="mdi:chevron-down"
                    width={20}
                    height={20}
                    className="text-gray-400"
                  />
                </div>

                <button
                  onClick={handleSearch}
                  disabled={isLoading || !searchQuery.trim()}
                  className="bg-orange-500 hover:bg-orange-600 text-white px-6 md:px-8 py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <Icon
                        icon="mdi:loading"
                        width={20}
                        height={20}
                        className="animate-spin"
                      />
                      Searching...
                    </>
                  ) : (
                    <>
                      Search
                      <Icon icon="mdi:magnify" width={20} height={20} />
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {hasSearched && (
          <div className="">
            {/* Header */}
            <div className=" px-6 py-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-4">
                  <button
                    onClick={handleBackToSearch}
                    className="hidden lg:flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors"
                  >
                    <Icon icon="mdi:arrow-left" width={24} height={24} />
                    <span className="text-lg font-semibold">Back</span>
                  </button>
                  <h1 className="text-2xl font-bold">Search Results</h1>
                </div>
                <button className="hidden lg:flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                  <Icon icon="mi:filter" width={20} height={20} />
                  Filter Results
                </button>
              </div>
              <p className="text-gray-600">
                Found {searchedBusiness?.length} result
                {searchedBusiness?.length !== 1 ? "s" : ""} for "{searchQuery}"
              </p>
            </div>

            <div className="flex gap-x-12 h-fit lg:h-[calc(100vh-120px)]">
              {/* Map Section */}
              <div className="hidden lg:flex flex-1 relative">
                <div ref={mapRef} className="w-full h-full bg-gray-200">
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-100 to-green-100">
                    <div className="text-center p-8">
                      <Icon
                        icon="mdi:map-marker"
                        width={48}
                        height={48}
                        className="mx-auto mb-4 text-gray-400"
                      />
                      <p className="text-gray-600">
                        Interactive map will load here with Mapbox GL JS
                      </p>
                      <p className="text-sm text-gray-500 mt-2">
                        Add your Mapbox token to see the live map
                      </p>
                      <div className="mt-4 p-4 bg-white rounded-lg shadow-sm max-w-md mx-auto">
                        <p className="text-sm text-gray-700">
                          For now, you can see the business locations in the
                          sidebar. Each marker shows a number corresponding to
                          the business card.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Selected Business Info Overlay */}
                {selectedBusiness && (
                  <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 max-w-md">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-bold text-lg">
                        {selectedBusiness.name}
                      </h3>
                      <button
                        onClick={() => setSelectedBusiness(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <Icon icon="mdi:close" width={20} height={20} />
                      </button>
                    </div>
                    <div className="flex items-center gap-2 mb-2">
                      <Icon
                        icon="mdi:map-marker"
                        width={16}
                        height={16}
                        className="text-gray-400"
                      />
                      <p className="text-sm text-gray-600">
                        {/* {selectedBusiness.address} */}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Icon
                        icon="mdi:phone"
                        width={16}
                        height={16}
                        className="text-gray-400"
                      />
                      <p className="text-sm text-gray-600">
                        {selectedBusiness.phone_number}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Results Sidebar */}
              <div className="w-full lg:w-[480px] overflow-y-auto">
                {searchedBusiness?.length! > 0 ? (
                  searchedBusiness?.map((business: Business, index: number) => (
                    <BusinessCard
                      key={business.id}
                      business={business}
                      index={index}
                      isSelected={selectedBusiness?.id === business.id}
                      onClick={() => setSelectedBusiness(business)}
                    />
                  ))
                ) : (
                  <div className="p-8 text-center">
                    <Icon
                      icon="mdi:search-off"
                      width={48}
                      height={48}
                      className="mx-auto mb-4 text-gray-400"
                    />
                    <p className="text-gray-600">No businesses found</p>
                    <button
                      onClick={handleBackToSearch}
                      className="mt-4 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                    >
                      Back to Search
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fadeIn 0.6s ease-out forwards;
        }

        .animate-slide-up {
          opacity: 0;
          animation: slideUp 0.8s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

interface BusinessCardProps {
  business: Business;
  index: number;
  isSelected: boolean;
  onClick: () => void;
}

const BusinessCard: React.FC<BusinessCardProps> = ({
  business,
  index,
  isSelected,
  onClick,
}) => {
  const isClaimed = business.status === "Claimed";

  return (
    <div
      onClick={onClick}
      className={`p-6 border rounded-md border-gray-200 cursor-pointer transition-all hover:bg-gray-50 ${
        isSelected ? "bg-blue-50 border-l-4 border-l-blue-500" : ""
      }`}
      style={{
        animation: `fadeIn 0.4s ease-out forwards ${index * 0.1}s`,
        opacity: 0,
      }}
    >
      <div className=" mb-4">
          <div className="flex flex-col lg:flex-row items-center justify-between w-full">
            <h3 className="text-lg md:text-xl font-semibold">
              {business.name}
            </h3>
            <div className="flex items-center gap-2 text-gray-500">
          <Icon icon="mdi:bookmark" width={16} height={16} />
          <span className="text-sm">{business.saved} saved</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2 mt-1">
              <Icon
                icon="mdi:map-marker"
                width={14}
                height={14}
                className="text-gray-400"
              />
              {/* <p className="text-sm text-gray-600">{business.address}</p> */}
            </div>
            <div className="flex items-center gap-2 mt-1">
              <Icon
                icon="mdi:phone"
                width={14}
                height={14}
                className="text-gray-400"
              />
              <p className="text-sm text-gray-600">{business.phone_number}</p>
            </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        {isClaimed ? (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm">
            <Icon icon="mdi:check-circle" width={16} height={16} />
            Claimed & Verified
          </div>
        ) : (
          <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-100 text-orange-700 rounded-lg text-sm">
            <Icon icon="mdi:alert-circle" width={16} height={16} />
            Unclaimed - Claim Now!
          </div>
        )}
      </div>

      <div className="flex gap-3">
        {isClaimed ? (
          <>
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                // Handle view profile
                console.log("View profile:", business.id);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:eye" width={16} height={16} />
              View Profile
            </button>
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                // Handle edit details
                console.log("Edit details:", business.id);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:pencil" width={16} height={16} />
              Edit Details
            </button>
          </>
        ) : (
          <>
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                // Handle claim business
                console.log("Claim business:", business.id);
              }}
              className="flex-1 px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:flag" width={16} height={16} />
              Claim This Business
            </button>
            <button
              onClick={(e: React.MouseEvent) => {
                e.stopPropagation();
                // Handle view details
                console.log("View details:", business.id);
              }}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium flex items-center justify-center gap-2"
            >
              <Icon icon="mdi:information" width={16} height={16} />
              View Details
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BusinessSearchMap;
