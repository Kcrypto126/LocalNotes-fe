import React, { useState, useEffect, useRef } from 'react';
import { Icon } from '@iconify/react';

interface Location {
  city: string;
  region: string;
  country: string;
  latitude: number;
  longitude: number;
}

interface MapProps {
  onLocationSelected: (location: Location) => void;
  placeholder?: string;
  defaultValue?: string;
  apiToken: string;
}

const Map: React.FC<MapProps> = ({
  onLocationSelected,
  placeholder = "Search for a location",
  defaultValue = "",
  apiToken
}) => {
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<any[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Fetch suggestions from Mapbox
  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      setShowDropdown(false);
      return;
    }

    setIsLoading(true);
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(
            query
          )}.json?access_token=${apiToken}&types=place,locality,region,country&limit=5`
        );
        
        if (!response.ok) {
          throw new Error('Failed to fetch suggestions');
        }

        const data = await response.json();
        setSuggestions(data.features || []);
        setShowDropdown(true);
      } catch (error) {
        console.error('Mapbox geocoding error:', error);
        setSuggestions([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query, apiToken]);

  const handleSelect = (place: any) => {
    const [longitude, latitude] = place.center;
    const context = place.context || [];
    
    let city = place.text;
    let region = '';
    let country = '';

    // Extract region and country from context
    context.forEach((item: any) => {
      if (item.id.startsWith('region')) {
        region = item.text;
      }
      if (item.id.startsWith('country')) {
        country = item.text;
      }
    });

    // If place type is region or country, adjust accordingly
    if (place.place_type.includes('region')) {
      region = place.text;
      city = '';
    } else if (place.place_type.includes('country')) {
      country = place.text;
      city = '';
      region = '';
    }

    const location: Location = {
      city,
      region,
      country,
      latitude,
      longitude,
    };

    onLocationSelected(location);
    setQuery(place.place_name);
    setShowDropdown(false);
    setSuggestions([]);
  };

  const clearInput = () => {
    setQuery('');
    setSuggestions([]);
    setShowDropdown(false);
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full">
      <div className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowDropdown(true)}
          placeholder={placeholder}
          className="w-full px-4 py-2 pr-20 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
        />
        
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {isLoading && (
            <Icon 
              icon="mdi:loading" 
              className="w-4 h-4 text-gray-400 animate-spin" 
            />
          )}
          {query && !isLoading && (
            <button
              type="button"
              onClick={clearInput}
              className="p-1 hover:bg-gray-100 rounded"
            >
              <Icon icon="mdi:close" className="w-4 h-4 text-gray-400" />
            </button>
          )}
          <Icon icon="mdi:map-marker" className="w-5 h-5 text-gray-400" />
        </div>
      </div>
      
      {showDropdown && suggestions.length > 0 && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
        >
          {suggestions.map((place, index) => (
            <button
              key={place.id || index}
              type="button"
              onClick={() => handleSelect(place)}
              className="w-full px-4 py-3 text-left hover:bg-gray-50 focus:bg-gray-50 focus:outline-none border-b border-gray-100 last:border-b-0 transition-colors"
            >
              <div className="flex items-start gap-2">
                <Icon 
                  icon="mdi:map-marker-outline" 
                  className="w-5 h-5 text-orange-500 mt-0.5 flex-shrink-0" 
                />
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-gray-900 truncate">
                    {place.text}
                  </div>
                  <div className="text-sm text-gray-500 truncate">
                    {place.place_name}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {showDropdown && !isLoading && suggestions.length === 0 && query.length >= 2 && (
        <div 
          ref={dropdownRef}
          className="absolute z-50 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg p-4 text-center text-gray-500 text-sm"
        >
          No locations found for "{query}"
        </div>
      )}
    </div>
  );
};

export default Map;