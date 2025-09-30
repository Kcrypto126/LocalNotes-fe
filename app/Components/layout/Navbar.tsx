import React, { useState } from 'react';
// import { Search, Mic, Plus, Settings, Bell, User } from 'lucide-react';
import { Icon } from '@iconify/react';
import UiButton from '../UI/UiButton';


interface HeaderProps {
  userName?: string;
  onCreateList?: () => void;
  onSearch?: (query: string) => void;
  onVoiceSearch?: () => void;
  onSettings?: () => void;
  onNotifications?: () => void;
  onUserProfile?: () => void;
}

const Navbar: React.FC<HeaderProps> = ({
  userName = "Kaytlyn",
  onCreateList,
  onSearch,
  onVoiceSearch,
  onSettings,
  onNotifications,
  onUserProfile
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchQuery(value);
    onSearch?.(value);
  };

  const handleVoiceSearch = () => {
    console.log('Voice search clicked');
    onVoiceSearch?.();
  };

  return (
    <header className="bg-white border-b border-gray-200 px-[3%] py-4">
      <div className="flex items-center justify-between max-w-full">
        
        {/* Logo */}
        <div className="flex-shrink-0">
          <h1 className="text-2xl font-bold text-gray-800">
            Local<span className="text-orange-500">Notes</span>
          </h1>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-2xl mx-8">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Icon icon="iconamoon:search-thin" width="24" height="24"  style={{color: "#fff"}} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Explore the notes..."
              className="block w-full pl-12 pr-12 py-3 border border-gray-200 rounded-full bg-gray-50 text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
            />
            <div className="absolute inset-y-0 right-0 pr-4 flex items-center">
              <button
                onClick={handleVoiceSearch}
                className="p-1 rounded-full hover:bg-gray-200 transition-colors duration-200"
                aria-label="Voice search"
              >
                <Icon icon="lets-icons:mic-light" width="24" height="24"  style={{color: "#000"}} />
              </button>
            </div>
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="flex items-center space-x-3">
          
          {/* Create New List Button */}
          <UiButton children={"Create New List"}  frontIcon={<Icon icon="mdi:plus" width="24" height="24"  style={{color: "#fff"}} />} className='bg-primary text-white font-semibold' />

          {/* Settings */}
          <button
            onClick={onSettings}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200"
            aria-label="Settings"
          >
            <Icon icon="akar-icons:gear" width="24" height="24"  style={{color: "#000"}} />
          </button>

          {/* Notifications */}
          <button
            onClick={onNotifications}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors duration-200 relative"
            aria-label="Notifications"
          >
            <Icon icon="bxs:bell" width="24" height="24"  style={{color: "#000"}} />
            {/* Notification dot - you can conditionally render this */}
            {/* <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span> */}
          </button>

          {/* User Profile */}
          <div className="relative">
            <button
              onClick={onUserProfile}
              className="flex items-center space-x-2 p-1 rounded-full hover:bg-gray-100 transition-colors duration-200"
              aria-label="User profile"
            >
              <div className="h-8 w-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span className="text-white text-sm font-medium">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
              <span className="text-gray-700 font-medium hidden sm:block">
                {userName}
              </span>
              <svg
                className="h-4 w-4 text-gray-400 hidden sm:block"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

// Example usage component


export default Navbar;