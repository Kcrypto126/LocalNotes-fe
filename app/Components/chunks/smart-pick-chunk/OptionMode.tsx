import React, { useState, useEffect, useCallback } from "react";
import { Icon } from "@iconify/react";
import { useSmartPickStore } from "~/stores/smartPickStore";
import { useCreateConversation } from "./useSmartPicks";
import { debounce } from "lodash-es";
import accountServices from "../../../http/account-api/account.services";
import type { searchUserDAO } from "~/http/account-api/types";
import AIRecommendationResult from "./AIRecommendationResult";

interface SelectedUser {
  id: string;
  name: string;
}

const OptionMode = () => {
  const store = useSmartPickStore();
  const { createConversation } = useCreateConversation();
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedMode, setSelectedMode] = useState<"Personality" | "Vibe">(
    "Personality"
  );
  const [currentMode, setCurrentMode] = useState<"input" | "output">("input");
  const [selectedPersonalityOption, setSelectedPersonalityOption] =
    useState<string>("");
  const [selectedVibeOption, setSelectedVibeOption] = useState<string>("");
  const [usernameInput, setUsernameInput] = useState<string>("");
  const [selectedUsers, setSelectedUsers] = useState<SelectedUser[]>([]); // For display
  const [searchResults, setSearchResults] = useState<searchUserDAO[]>([]);
  const [isSearching, setIsSearching] = useState<boolean>(false);
  const [showSearchResults, setShowSearchResults] = useState<boolean>(false);

  const occasions = [
    "Date",
    "Hangout",
    "Adventure",
    "Solo",
    "Tourist",
    "Just Curious",
  ];
  const times = ["Morning", "Afternoon", "Evening"];
  const personalityOptions = [
    "My Personality Match",
    "Try Something Opposite",
    "Local Vibes",
  ];
  const vibeOptions = [
    "Chill",
    "Romantic",
    "Social",
    "Adventurous",
    "Creative",
    "Peaceful",
    "Trendy",
    "Hidden",
    "Wild",
  ];

  // Debounced search function
  const searchUsers = useCallback(
    debounce(async (q: string) => {
      if (!q.trim()) {
        setSearchResults([]);
        setShowSearchResults(false);
        setIsSearching(false);
        return;
      }

      try {
        setIsSearching(true);
        const response = await accountServices.searchUser({ q });
        
        if (response.data?.data) {
          setSearchResults(response.data.data);
          setShowSearchResults(true);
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
    }, 300),
    []
  );

  useEffect(() => {
    searchUsers(usernameInput);
    
    // Cleanup
    return () => {
      searchUsers.cancel();
    };
  }, [usernameInput, searchUsers]);

  // Close search results when clicking outside
  useEffect(() => {
    const handleClickOutside = () => {
      if (showSearchResults) {
        setShowSearchResults(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [showSearchResults]);

  const handleAddUser = (user: searchUserDAO) => {
    // Check if user is already selected
    if (!selectedUsers.some(selectedUser => selectedUser.id === user.id)) {
      const newUser: SelectedUser = {
        id: user.id,
        name: user.name
      };
      setSelectedUsers(prev => [...prev, newUser]);
      setUsernameInput("");
      setShowSearchResults(false);
    }
  };

  const handleRemoveUser = (userId: string) => {
    setSelectedUsers(prev => prev.filter(user => user.id !== userId));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (searchResults.length > 0 && usernameInput.trim()) {
        // Add the first search result if available
        handleAddUser(searchResults[0]);
      }
    }
  };

  const handleSearchInputClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (usernameInput.trim() && searchResults.length > 0) {
      setShowSearchResults(true);
    }
  };

  const handleNewChat = () => {
    setSelectedOccasion("");
    setSelectedTime("");
    setSelectedMode("Personality");
    setSelectedPersonalityOption("");
    setSelectedVibeOption("");
    setUsernameInput("");
    setSelectedUsers([]);
    setSearchResults([]);
    setShowSearchResults(false);
    store.setError(null);
    store.setSuccess(false);
    store.setCurrentConversation(null);
    setCurrentMode('input');
  };

  const handleSubmit = async () => {
    setCurrentMode("output");
    const userIds = selectedUsers.map(user => user.id);
    
    const conversationData = {
      occassion: selectedOccasion,
      time_of_day: selectedTime,
      orientation: selectedMode.toUpperCase(),
      personality:
        selectedMode === "Personality" ? selectedPersonalityOption : null,
      vibe: selectedMode === "Vibe" ? selectedVibeOption : null,
      linked_users: userIds, // Array of IDs
      is_free_text: false,
    };

    await createConversation(conversationData);
  };

  const handleSkipAndSubmit = async () => {
    setCurrentMode("output");
    const conversationData = {
      occassion: selectedOccasion,
      time_of_day: selectedTime,
      orientation: selectedMode.toUpperCase(),
      personality:
        selectedMode === "Personality" ? selectedPersonalityOption : null,
      vibe: selectedMode === "Vibe" ? selectedVibeOption : null,
      linked_users: [], // Empty array
      is_free_text: false,
    };

    await createConversation(conversationData);
  };

  // Check if required fields are filled for submission
  const canSubmit =
    selectedOccasion &&
    selectedTime &&
    (selectedMode === "Personality"
      ? selectedPersonalityOption
      : selectedVibeOption);

  return (
    <div className="overflow-y-scroll h-full flex-1 no-scrollbar p-8">
      <div className="">
        {/* Welcome Banner */}
        { currentMode === "input" &&
            <div>
                <div className="bg-primary text-white rounded-2xl p-8 mb-7">
          <div className="flex items-start gap-3 mb-4">
            <Icon icon="ph:sparkle" className="w-8 h-8" />
            <h1 className="text-3xl madimi-one-regular">Welcome to Smart pick</h1>
          </div>
          <p className="text-orange-50">
            Discover personalised recommendations just for you, your friends, or
            your group. Smart Pick uses your lists, preferences and shared
            connections to find the perfect spots you'll love.
          </p>
        </div>

        {/* What's the occasion */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">
            What's the occasion?
          </h3>
          <div className="flex flex-wrap gap-3">
            {occasions.map((occasion) => (
              <button
                key={occasion}
                onClick={() => setSelectedOccasion(occasion)}
                className={`px-6 py-1.5 rounded-md text-base font-medium transition-colors ${
                  selectedOccasion === occasion
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {occasion}
              </button>
            ))}
          </div>
        </div>

        {/* What time of day */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">
            What time of the day?
          </h3>
          <div className="flex flex-wrap gap-3">
            {times.map((time) => (
              <button
                key={time}
                onClick={() => setSelectedTime(time)}
                className={`px-6 py-1.5 rounded-md font-medium transition-colors ${
                  selectedTime === time
                    ? "bg-orange-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {time}
              </button>
            ))}
          </div>
        </div>

        {/* Personality/Vibes Selection */}
        <div className="mb-6">
          <h3 className="font-semibold text-gray-900 mb-3">
            Want smarter results? Use personality. Want fast picks? Choose a
            vibe.
          </h3>
          <div className="flex gap-3 mb-4">
            <button
              onClick={() => setSelectedMode("Personality")}
              className={`px-6 py-2 rounded-md font-medium transition-colors ${
                selectedMode === "Personality"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Personality
            </button>
            <button
              onClick={() => setSelectedMode("Vibe")}
              className={`px-6 py-2 rounded-full font-medium transition-colors ${
                selectedMode === "Vibe"
                  ? "bg-orange-500 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Vibes
            </button>
          </div>
          {selectedMode === "Personality" ? (
            <div className="flex flex-wrap gap-3">
              {personalityOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedPersonalityOption(option)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedPersonalityOption === option
                      ? "bg-orange-500 text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap gap-3">
              {vibeOptions.map((option) => (
                <button
                  key={option}
                  onClick={() => setSelectedVibeOption(option)}
                  className={`px-6 py-2 rounded-full font-medium transition-colors ${
                    selectedVibeOption === option
                      ? "bg-orange-500 text-white"
                      : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Link Profile */}
        <div className="mb-6 relative">
          <h3 className="font-semibold text-gray-900 mb-3">
            Link profile (optional)
          </h3>

          {/* Username Input with Search */}
          <div className="flex gap-3 mb-3 relative" onClick={handleSearchInputClick}>
            <div className="flex-1 relative">
              <input
                type="text"
                value={usernameInput}
                onChange={(e) => setUsernameInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Search usernames"
                className="w-1/2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              
              {/* Search loading indicator */}
              {isSearching && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-5 h-5 border-2 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                </div>
              )}
            </div>
          </div>
          {showSearchResults && searchResults.length > 0 && (
            <div 
              className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto"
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
                      onClick={() => handleAddUser(user)}
                      disabled={isSelected}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
                        isSelected 
                          ? 'bg-green-50 cursor-default' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="shrink-0">
                        <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                          <Icon icon="ph:user" className="w-4 h-4 text-orange-600" />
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
                          <Icon icon="ph:check-circle" className="w-5 h-5" />
                        </div>
                      ) : (
                        <div className="text-gray-400">
                          <Icon icon="ph:plus" className="w-5 h-5" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Display Selected Users */}
          {selectedUsers.length > 0 && (
            <div className="mb-4 mt-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">
                Linked Profiles:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedUsers.map((user) => (
                  <div
                    key={user.id}
                    className="flex items-center gap-1 bg-orange-100 text-orange-700 px-3 py-1 rounded-full"
                  >
                    <span>{user.name}</span>
                    <button
                      onClick={() => handleRemoveUser(user.id)}
                      className="ml-1 text-orange-700 hover:text-orange-900"
                    >
                      <Icon icon="ph:x" className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleSubmit}
              disabled={!canSubmit || store.loading}
            >
              {store.loading ? "Processing..." : "Get Recommendations"}
            </button>
            <button
              className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleSkipAndSubmit}
              disabled={!canSubmit || store.loading}
            >
              Skip & Continue
            </button>
          </div>
        </div>
            </div>
        }

        {currentMode === "output" && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Smart Pick Results</h2>
              <button
                className="flex items-center gap-2 text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors"
                onClick={handleNewChat}
              >
                <Icon
                  icon="f7:sparkles"
                  width={16}
                  height={16}
                  className="text-white rotate-90 font-bold"
                />
                Generate Another
              </button>
            </div>

            {store.error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex items-center gap-2 text-red-700">
                  <Icon icon="ph:warning" className="w-5 h-5" />
                  <span className="font-medium">Error:</span>
                  <span>{store.error}</span>
                </div>
              </div>
            )}

            {store.loading && (
              <div className="mb-6 p-6 bg-gray-50 rounded-2xl">
                <div className="flex flex-col items-center justify-center">
                  <div className="relative mb-4">
                    <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin"></div>
                    <Icon 
                      icon="ph:brain" 
                      className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-orange-500"
                    />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    AI is thinking...
                  </h3>
                  <p className="text-gray-600 text-center mb-4">
                    Analyzing your preferences to find the perfect recommendations.
                    This may take a moment.
                  </p>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                    <div className="w-2 h-2 bg-orange-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                  </div>
                </div>
              </div>
            )}
            
            {store.success && store.currentConversation && (
              // <div className="mb-6 p-6 bg-gradient-to-r from-orange-50 to-amber-50 rounded-2xl border border-orange-100">
              //   <div className="flex items-center gap-3 mb-4">
              //     <div className="p-2 bg-orange-500 rounded-lg">
              //       <Icon
              //         icon="ph:sparkle-fill"
              //         className="w-6 h-6 text-white"
              //       />
              //     </div>
              //     <h3 className="text-2xl font-bold text-gray-900">
              //       Your Personalized Recommendations
              //     </h3>
              //   </div>

              //   {/* Display current conversation data */}
              //   <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
              //     <div className="mb-4">
              //       <h4 className="font-semibold text-gray-900 mb-2">
              //         Selected Options:
              //       </h4>
              //       <div className="flex flex-wrap gap-2">
              //         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
              //           Occasion: {selectedOccasion}
              //         </span>
              //         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
              //           Time: {selectedTime}
              //         </span>
              //         <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-sm">
              //           {selectedMode}:{" "}
              //           {selectedMode === "Personality"
              //             ? selectedPersonalityOption
              //             : selectedVibeOption}
              //         </span>
              //         {selectedUsers.length > 0 && (
              //           <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
              //             {selectedUsers.length} profile{selectedUsers.length > 1 ? 's' : ''} linked
              //           </span>
              //         )}
              //       </div>
              //     </div>

              //     {/* Display the conversation content */}
              //     <div className="mt-6">
              //       <h4 className="font-semibold text-gray-900 mb-3">
              //         AI Recommendations:
              //       </h4>
              //       <div className="prose max-w-none">
              //         <div className="p-4 bg-gray-50 rounded-lg">
              //           <pre className="whitespace-pre-wrap font-sans text-gray-800">
              //             {JSON.stringify(store.currentConversation, null, 2)}
              //           </pre>
              //         </div>
              //       </div>
              //     </div>

              //     {/* Display linked profiles if any */}
              //     {selectedUsers.length > 0 && (
              //       <div className="mt-6">
              //         <h4 className="font-semibold text-gray-900 mb-2">
              //           Linked Profiles:
              //         </h4>
              //         <div className="flex flex-wrap gap-2">
              //           {selectedUsers.map((user) => (
              //             <div
              //               key={user.id}
              //               className="flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-lg border border-blue-100"
              //             >
              //               <Icon icon="ph:user" className="w-4 h-4" />
              //               <span>{user.name}</span>
              //             </div>
              //           ))}
              //         </div>
              //       </div>
              //     )}
              //   </div>
              // </div>
              <AIRecommendationResult conversation={store.currentConversation} />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default OptionMode;