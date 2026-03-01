import React, {useState, useMemo, useEffect, useCallback} from "react";
import { debounce } from "lodash-es";
import type { searchUserDAO } from "~/http/account-api/types";
import accountServices from "~/http/account-api/account.services";
import { Icon } from "@iconify/react";


interface UserSearchInputProps {
  selectedUsers: searchUserDAO[];
  onAddUser: (user: searchUserDAO) => void;
  onRemoveUser: (userId: string) => void;
}

const UserSearchInput: React.FC<UserSearchInputProps> = React.memo(({
  selectedUsers,
  onAddUser,
  onRemoveUser,
}) => {
  const [usernameInput, setUsernameInput] = useState<string>("");
  const [searchResults, setSearchResults] = useState<searchUserDAO[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);
  const searchInputRef = React.useRef<HTMLDivElement>(null);

  // Debounced search function for users (stable reference)
  const searchUsers = useMemo(() => debounce(async (query: string) => {
    if (!query.trim()) {
      setSearchResults([]);
      setShowSearchResults(false);
      setIsSearching(false);
      return;
    }

    try {
      setIsSearching(true);
      const response = await accountServices.searchUser({ q: query });

      if (response.data?.data) {
        setSearchResults(response.data.data);
        setShowSearchResults(true);
      } else {
        setSearchResults([]);
        setShowSearchResults(false);
      }
    } catch (error) {
      console.error("Error searching users:", error);
      setSearchResults([]);
      setShowSearchResults(false);
    } finally {
      setIsSearching(false);
    }
  }, 300), []); // Empty dependency array ensures stability

  // Effect to trigger search when input changes
  useEffect(() => {
    searchUsers(usernameInput);

    return () => {
      searchUsers.cancel();
    };
  }, [usernameInput, searchUsers]);

  // Handle user selection (passed up to parent)
  const handleSelectUser = (user: searchUserDAO) => {
    onAddUser(user);
    setUsernameInput("");
    setShowSearchResults(false);
  };

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchInputRef.current && !searchInputRef.current.contains(event.target as Node)) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Handle click on the input area to show results if they exist
  const handleSearchInputClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (usernameInput.trim() && searchResults.length > 0) {
      setShowSearchResults(true);
    }
  }, [usernameInput, searchResults.length]);

  // Handle button click for adding user
  const handleAddButtonClick = useCallback(() => {
    if (searchResults.length > 0 && usernameInput.trim()) {
      handleSelectUser(searchResults[0]);
    }
  }, [searchResults, usernameInput]);

  return (
    <>
      <div 
        className="relative mb-3" 
        ref={searchInputRef}
        onClick={handleSearchInputClick}
      >
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              type="text"
              // The key fix: This component handles its own local state, 
              // minimizing re-renders in the parent CreateListForm.
              value={usernameInput}
              onChange={(e) => setUsernameInput(e.target.value)}
              placeholder="Search for users..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              onFocus={() => {
                if (searchResults.length > 0) setShowSearchResults(true);
              }}
            />
            {isSearching && (
              <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
              </div>
            )}
          </div>
          <button
            type="button"
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 flex items-center gap-2 transition duration-150"
            onClick={handleAddButtonClick}
            disabled={!usernameInput.trim() || isSearching || searchResults.length === 0}
          >
            <Icon icon={"mdi:plus"} className="w-4 h-4" /> {/* Iconify: mdi:plus -> Lucide: Plus */}
            Add
          </button>
        </div>
        
        {/* Search Results Dropdown */}
        {showSearchResults && searchResults.length > 0 && (
          <div 
            className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
            // Stop propagation here to prevent immediate close via document listener
            onClick={(e) => e.stopPropagation()} 
          >
            <div className="p-2">
              <div className="text-xs font-medium text-gray-500 px-3 py-2">
                Search Results
              </div>
              {searchResults.map((user) => {
                const isSelected = selectedUsers.some(selectedUser => selectedUser.id === user.id);
                return (
                  <button
                    key={user.id}
                    onClick={() => handleSelectUser(user)}
                    disabled={isSelected}
                    className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                      isSelected 
                        ? 'bg-green-50 text-green-700 cursor-default' 
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="shrink-0">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                       <Icon icon={"ph:user"}  className="w-4 h-4 text-orange-600" /> {/* Iconify: ph:user -> Lucide: User */}
                      </div>
                    </div>
                    <div className="flex-1 text-left">
                      <div className="font-medium text-gray-900">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-500">@{user.name}</div>
                    </div>
                    {isSelected ? (
                      <div className="text-green-600">
                        <Icon icon={"ph:check-circle"}  className="w-5 h-5" /> {/* Iconify: ph:check-circle -> Lucide: CheckCircle */}
                      </div>
                    ) : (
                      <div className="text-gray-400">
                         <Icon icon={"mdi:plus"} className="w-5 h-5" /> {/* Iconify: ph:plus -> Lucide: Plus */}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Display Selected Users (kept in this component for visual continuity) */}
      {selectedUsers.length > 0 && (
        <div className="mt-3">
          <div className="text-sm font-medium text-gray-700 mb-2">
            Selected Users:
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedUsers.map((user) => (
              <div
                key={user.id}
                className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm"
              >
                <span>{user.name}</span>
                <button
                  type="button"
                  onClick={() => onRemoveUser(user.id)}
                  className="ml-1 text-orange-700 hover:text-orange-900 transition duration-150"
                >
                   <Icon icon={"ph:x"} className="w-4 h-4" /> {/* Iconify: ph:x -> Lucide: X */}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
});

export default UserSearchInput