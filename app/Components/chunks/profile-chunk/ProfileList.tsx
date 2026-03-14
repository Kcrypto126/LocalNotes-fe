import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";
import DraftCard from "~/Components/UI/DraftCard";
import {
  useFollowingLists,
  useProfile,
  useSimilarLists,
} from "./useProfileList";
import { PATHS } from "~/router/path";
import { useNavigate } from "react-router";
import UserCard from "./UserCard";
import { useSimilarUsers, fetchCategories } from "./useProfileList";
import { useUserStore } from "~/stores/UserStore";
import SimilarListCard from "~/Components/UI/SimilarListCard";
import { useListStore } from "~/stores/listStore";
import SelectDropdown from "~/Components/UI/SelectDropdown";
import type { categoriesItemDAO } from "~/http/home-api/type";
import type { ListItemDAO } from "~/http/list-api/types";

// Dropdown Component
interface DropdownProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  options?: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, icon }) => {
  return (
    <div className="relative">
      <button className="flex items-center px-2  lg:space-x-2 lg:px-4 py-2 bg-white border border-gray-200 rounded-lg text-xs lg:text-base text-gray-700 hover:bg-gray-50">
        {icon}
        <span>{value}</span>
        <Icon icon="lucide:chevron-down" className="w-3 h-3 lg:w-4 lg:h-4" />
      </button>
    </div>
  );
};

type TabType =
  | "my-lists"
  | "saved"
  | "collaborative"
  | "contributed"
  | "recent"
  | "shared-with-me"
  | "draft";

interface Tab {
  id: TabType;
  label: string;
  icon: string;
}

const ProfileList: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<string[]>(["1", "2", "3"]);
  const [activeTab, setActiveTab] = useState<TabType>("my-lists");
  const [selectedCategoryId, setSelectedCategoryId] = useState("");
  const { followingList, followingListLoading, followingError } =
    useFollowingLists(selectedCategoryId);
  const { categories } = fetchCategories();
  const navigate = useNavigate();
  const categoryNames =
    categories?.data.map((c: categoriesItemDAO) => c.name) ?? [];
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedStatus, setSelectedStatus] = useState<string>("Published");
  const statusOpts = ["Published", "Draft", "Archived"];

  const tabs: Tab[] = [
    { id: "my-lists", label: "My Lists", icon: "ph:kanban-fill" },
    { id: "saved", label: "Saved Lists", icon: "ph:list-bullets" },
    { id: "draft", label: "Drafts", icon: "ph:file-dashed-fill" },
    {
      id: "collaborative",
      label: "Collaborative Lists",
      icon: "ph:users-three-fill",
    },
    { id: "contributed", label: "Contributed Lists", icon: "ph:list-checks" },
    {
      id: "recent",
      label: "Recent Activity Feed",
      icon: "ph:television-simple-fill",
    },
    {
      id: "shared-with-me",
      label: "Shared With Me",
      icon: "ph:share-network-fill",
    },
  ];

  useEffect(() => {
    console.log("Selected category changed:", selectedCategoryId);
    useFollowingLists(selectedCategoryId);
  }, [selectedCategoryId]);

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    console.log("Active tab:", tabId);
  };
  const { user } = useUserStore();
  const id = user?.id;
  const { similarList, similarListLoading } = useSimilarLists();

  const { list, isLoading, error } = useProfile({
    category: activeTab === "draft" ? "my-lists" : activeTab,
    dto: {
      status: selectedStatus,
    },
  });
  const filteredList = list?.filter((card: ListItemDAO) => {
    console.log(selectedCategory, card.category);
    return selectedCategory === "All" || card.category === selectedCategory;
  });
  const {
    list: draftList,
    isLoading: draftLoading,
    error: draftError,
  } = useProfile({
    category: "my-lists",
    dto: {
      status: "Draft",
    },
    enabled: activeTab === "draft",
  });

  const isLoadingState = activeTab === "draft" ? draftLoading : isLoading;
  const errorState = activeTab === "draft" ? draftError : error;
  const { similarUsers } = useSimilarUsers(id || "");
  const isActivityFeed = activeTab === "recent";

  return (
    <div className="bg-white p-4 pb-8">
      <div>
        <div className="border-b border-gray-200 mb-6">
          <div className="flex items-center gap-6 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap
                  border-b-2 transition-colors
                  ${
                    activeTab === tab.id
                      ? "border-orange-500 text-orange-600"
                      : "border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300"
                  }
                `}
              >
                <Icon icon={tab.icon} className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-col lg:flex-row gap-y-3 lg:items-center justify-between mb-8">
          {!isActivityFeed && (
            <div className="flex flex-wrap items-center space-x-3 lg:space-x-4">
            <span className="text-sm text-gray-600">Filter by:</span>
            <SelectDropdown
              label="Category"
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={["All", ...categoryNames]}
              icon={<Icon icon="ph:squares-four" className="w-4 h-4" />}
            />

            {/* <SelectDropdown
              label="Location"
              value={selectedLocation}
              onChange={setSelectedLocation}
              options={[""]}
              icon={<Icon icon="ph:map-pin-fill" className="w-4 h-4" />}
            /> */}

            <SelectDropdown
              label="Status"
              value={selectedStatus}
              onChange={setSelectedStatus}
              options={statusOpts}
              icon={
                <div
                  className={`w-4 h-4 rounded-full bg-gray-300 ${activeTab === "draft" ? "hidden" : ""}`}
                />
              }
            />
          </div>
          )}

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <Dropdown
              label="Sort"
              value="Top Engaged List"
              icon={
                <div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-xs">📊</span>
                </div>
              }
            />

            <div className="flex items-center space-x-1 ml-4 border rounded-md border-gray-200">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 ${viewMode === "grid" ? "bg-light" : ""}`}
              >
                <Icon
                  icon="ph:kanban-light"
                  className="w-3 h-3 lg:w-5 lg:h-5"
                />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 ${viewMode === "list" ? "bg-light" : ""}`}
              >
                <Icon
                  icon="ph:list-bullets"
                  className="w-3 h-3 lg:w-5 lg:h-5"
                />
              </button>
            </div>
          </div>
        </div>

        {/* Activity Feed View */}
        {isActivityFeed ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              {followingListLoading && (
                <div className="flex items-center justify-center py-20">
                  <div className="flex flex-col items-center gap-3">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                    <p className="text-gray-500">Loading Lists...</p>
                  </div>
                </div>
              )}
              {followingError && !followingListLoading && (
                <div className="flex items-center justify-center py-20">
                  <div className="flex flex-col items-center gap-3">
                    <Icon
                      icon="mdi:alert-circle"
                      className="w-16 h-16 text-red-500"
                    />
                    <p className="text-red-500 font-medium">
                      Error loading Lists
                    </p>
                    <button
                      onClick={() => window.location.reload()}
                      className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                    >
                      Retry
                    </button>
                  </div>
                </div>
              )}
              {!followingListLoading &&
                !followingError &&
                (!followingList || followingList.length === 0) && (
                  <div className="flex items-center justify-center py-20">
                    <div className="flex flex-col items-center gap-3">
                      <Icon
                        icon="ph:folder-open"
                        className="w-16 h-16 text-gray-300"
                      />
                      <p className="text-gray-500 font-medium">
                        Empty Activity Feed
                      </p>
                      <p className="text-gray-400 text-sm">
                        Interact with other users and lists to get started
                      </p>
                    </div>
                  </div>
                )}
              {!followingListLoading &&
                !followingError &&
                (!followingList || followingList.length === 0) && (
                  <CardGrid columns={1} gap={6}>
                    {followingList?.map((card) => (
                      <ListCard
                        key={card.id}
                        title={card.name}
                        id={card.id}
                        published_at={card.created_at}
                        description={card.notes}
                        reactions={card.likes}
                        saves={card.saves}
                        shares={card.shared_with.length}
                        is_liked={card.is_liked}
                        is_saved={card.is_saved}
                        is_pinned={card.isPinned}
                        location={card.location}
                        account={card.account}
                        category={card.category}
                        tags={card.items}
                        is_followed={card.account_is_followed}
                        personality_color={card.personality_color}
                      />
                    ))}
                  </CardGrid>
                )}
            </div>

            <div className="lg:col-span-1 space-y-6">
              {/* Similar Users */}
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  Similar Users You May like
                </h3>
              </div>
              <div className="space-y-2 max-h-[600px] overflow-y-auto">
                {similarUsers?.map((similarUser, index) => (
                  <UserCard
                    key={similarUser.id}
                    name={similarUser.name}
                    avatar=""
                    followers={similarUser.followers_count}
                    interactions={similarUser.follows_summary}
                    listCount={similarUser.num_lists}
                    is_followed={similarUser.is_followed}
                    id={similarUser.id}
                  />
                ))}
              </div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">
                  Similar Lists You May like
                </h3>
                <div
                  className="flex items-center gap-1 text-blue-600 text-sm"
                  onClick={() => navigate(PATHS.DASHBOARD.SMARTPICKS.url)}
                >
                  <Icon icon="ph:magic-wand-fill" className="w-4 h-4" />
                  <span>Smart Pick</span>
                </div>
              </div>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                <CardGrid columns={1} gap={6}>
                  {similarList?.map((list) => (
                    <SimilarListCard
                      id={list.id}
                      name={list.name}
                      metadata={list.metadata}
                      onClick={() => {
                        console.log("Clicked list:", list);
                        console.log("Category:", list.id);
                        setSelectedCategoryId(list.id);
                      }}
                    />
                  ))}
                </CardGrid>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Loading State */}
            {isLoadingState && (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                  <p className="text-gray-500">Loading Lists...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {errorState && !isLoadingState && (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <Icon
                    icon="mdi:alert-circle"
                    className="w-16 h-16 text-red-500"
                  />
                  <p className="text-red-500 font-medium">
                    Error loading Lists
                  </p>
                  <button
                    onClick={() => window.location.reload()}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                  >
                    Retry
                  </button>
                </div>
              </div>
            )}

            {/* Empty State */}
            {!isLoadingState && !errorState && (
              <>
                {activeTab === "draft" &&
                  (!draftList || draftList.length === 0) && (
                    <div className="flex items-center justify-center py-20">
                      <div className="flex flex-col items-center gap-3">
                        <Icon
                          icon="ph:file-dashed"
                          className="w-16 h-16 text-gray-300"
                        />
                        <p className="text-gray-500 font-medium">
                          No drafts found
                        </p>
                        <p className="text-gray-400 text-sm">
                          Start creating a list and save it as draft to see it
                          here
                        </p>
                      </div>
                    </div>
                  )}

                {/* Other Tabs Empty State */}
                {activeTab !== "draft" && (!list || list.length === 0) && (
                  <div className="flex items-center justify-center py-20">
                    <div className="flex flex-col items-center gap-3">
                      <Icon
                        icon="ph:folder-open"
                        className="w-16 h-16 text-gray-300"
                      />
                      <p className="text-gray-500 font-medium">
                        No Lists found
                      </p>
                      <p className="text-gray-400 text-sm">
                        {activeTab === "my-lists"
                          ? "Create your first list to get started"
                          : `No ${tabs.find((t) => t.id === activeTab)?.label.toLowerCase()} available`}
                      </p>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* Content */}
            {!isLoadingState && !errorState && (
              <>
                {activeTab === "draft" && draftList && draftList.length > 0 && (
                  <CardGrid columns={3} gap={6} viewMode={viewMode}>
                    {draftList.map((card) => (
                      <DraftCard
                        key={card.id}
                        title={card.name}
                        tags={card.items}
                        id={card.id}
                        published_at={card.created_at}
                        description={card.notes}
                        reactions={card.likes}
                        saves={card.saves}
                        shares={card.shared_with.length}
                        is_liked={card.is_liked}
                        is_saved={card.is_saved}
                        is_pinned={card.isPinned}
                        location={card.location}
                        account={card.account}
                        category={card.category}
                        is_followed={card.account_is_followed}
                        personality_color={card.personality_color}
                      />
                    ))}
                  </CardGrid>
                )}

                {activeTab !== "draft" && list && list.length > 0 && (
                  <CardGrid columns={3} gap={6} viewMode={viewMode}>
                    {list.map((card) => (
                      <ListCard
                        key={card.id}
                        title={card.name}
                        tags={card.items}
                        id={card.id}
                        published_at={card.created_at}
                        description={card.notes}
                        reactions={card.likes}
                        saves={card.saves}
                        shares={card.shared_with.length}
                        is_liked={card.is_liked}
                        is_saved={card.is_saved}
                        is_pinned={card.isPinned}
                        location={card.location}
                        account={card.account}
                        category={card.category}
                        is_followed={card.account_is_followed}
                        personality_color={card.personality_color}
                      />
                    ))}
                  </CardGrid>
                )}
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileList;
