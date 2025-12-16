import React, { useState } from "react";
import { Icon } from "@iconify/react";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";
import {
  useFollowingLists,
  useProfile,
  useSimilarLists,
} from "./useProfileList";
import ProfileActivityItem from "./ProfileActivity";
import UserCard from "./UserCard";
import { useSimilarUsers } from "./useProfileList";
import { useUserStore } from "~/stores/UserStore";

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
      <button className="flex items-center space-x-2 px-4 py-2 bg-white border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
        {icon}
        <span>{value}</span>
        <Icon icon="lucide:chevron-down" className="w-4 h-4" />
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
  | "shared-with-me";

interface Tab {
  id: TabType;
  label: string;
  icon: string;
}

const ProfileList: React.FC = () => {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [favorites, setFavorites] = useState<string[]>(["1", "2", "3"]);
  const [activeTab, setActiveTab] = useState<TabType>("my-lists");
  const { followingList, followingListLoading, followingError } =
    useFollowingLists();
  const { similarList, similarListLoading } = useSimilarLists();

  const tabs: Tab[] = [
    { id: "my-lists", label: "My Lists", icon: "ph:kanban-fill" },
    { id: "saved", label: "Saved Lists", icon: "ph:list-bullets" },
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

  const mockActivityData = [
    {
      user: {
        name: "Zaid",
        avatar: "Z",
        time: "4 hours ago",
        location: "In Paris",
      },
      listTitle: "Best Coffee",
      items: [
        {
          id: "1",
          title: "Close Friends Cafe",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
        {
          id: "2",
          title: "Cafe O2",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
        {
          id: "3",
          title: "Cafe O3",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
        {
          id: "4",
          title: "Cafe O4",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
      ],
      likes: 1924,
      shares: 92,
      likedBy: ["Zaid", "Lynk"],
    },
    {
      user: {
        name: "Kaytlyn",
        avatar: "K",
        time: "4 hours ago",
        location: "In Paris",
      },
      listTitle: "Best Cinema",
      items: [
        {
          id: "1",
          title: "Close Friends Cafe",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
        {
          id: "2",
          title: "Cafe O2",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
      ],
      likes: 1924,
      shares: 92,
      likedBy: ["Zaid", "Lynk"],
    },
    {
      user: {
        name: "Kaytlyn",
        avatar: "K",
        time: "4 hours ago",
        location: "In Paris",
      },
      listTitle: "Best Cinema",
      items: [
        {
          id: "1",
          title: "Close Friends Cafe",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
        {
          id: "2",
          title: "Cafe O2",
          description:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam vitae placerat velit, id tempor quam. Integer et condimentum turpis. Fusce iaculis augue quam massa consequat. lobortis malesuada turpis viverra. In maximus velit ac lectus sodales eleifend. Donec eget urna...",
        },
      ],
      likes: 1924,
      shares: 92,
      likedBy: ["Zaid", "Lynk"],
    },
  ];

  const similarListsData = [
    {
      id: "similar-1",
      name: "List of good cafes in Paris",
      notes:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl...",
      likes: 201,
      saves: 99,
      shared_with: ["user1", "user2"],
      items: [
        {
          id: "5e18e02e-1360-4261-8366-2f9bf304d0a6",
          business: "0d1e9ad4-4e24-431f-834d-e075b0d2b0fb",
          tags: [
            {
              name: "Fun",
              id: "57578c78-3518-4c73-b959-ab53cc358ac5",
            },
          ],
          description: "Just checking",
          account: "418fdf04-1d5c-44a5-8cdb-39ef8a1da899",
        },
      ],
      isPinned: true,
      is_liked: false,
      is_saved: false,
      account: {
        id: "ew3ffovjconojecwl",
        name: "Faith Adeyinka",
        profile_image: null,
      },
      location: {
        city: "Norwich",
        region: "England",
        country: "United Kingdom",
        latitude: 52.628606,
        longitude: 1.29227,
      },
      category: "Coffee",
      published_at: "2024-01-15",
    },
    {
      id: "similar-2",
      name: "Famous tourist attractions",
      notes:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl...",
      likes: 201,
      saves: 99,
      shared_with: ["user3"],
      items: [
        {
          id: "5e18e02e-1360-4261-8366-2f9bf304d0a6",
          business: "0d1e9ad4-4e24-431f-834d-e075b0d2b0fb",
          tags: [
            {
              name: "Fun",
              id: "57578c78-3518-4c73-b959-ab53cc358ac5",
            },
          ],
          description: "Just checking",
          account: "418fdf04-1d5c-44a5-8cdb-39ef8a1da899",
        },
      ],
      isPinned: false,
      is_liked: false,
      is_saved: false,
      account: {
        id: "ew3ffovjconojecwl",
        name: "Faith Adeyinka",
        profile_image: null,
      },
      location: {
        city: "Norwich",
        region: "England",
        country: "United Kingdom",
        latitude: 52.628606,
        longitude: 1.29227,
      },
      category: "Travel",
      published_at: "2024-01-14",
    },
  ];

  const handleTabChange = (tabId: TabType) => {
    setActiveTab(tabId);
    console.log("Active tab:", tabId);
  };
  const { user } = useUserStore();
  const { list, isLoading, error } = useProfile({ category: activeTab });
  const id = user?.id;
  const { similarUsers } = useSimilarUsers(id || "");

  console.log("list data:", list);
  console.log("list length:", list?.length);
  console.log("list type:", typeof list);

  const isActivityFeed = activeTab === "recent";

  return (
    <div className="bg-white p-4 pb-8">
      <div>
        {/* Tabs Section - Always Visible */}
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

        {/* Filters and Controls - Always Visible for all tabs */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Filter by:</span>
            <Dropdown
              label="Category"
              value="Category"
              icon={<Icon icon="ph:grid-three" className="w-4 h-4" />}
            />
            <Dropdown
              label="Location"
              value="Location"
              icon={<Icon icon="ph:map-pin-fill" className="w-4 h-4" />}
            />
            <Dropdown
              label="Status"
              value="Status"
              icon={<div className="w-4 h-4 rounded-full bg-gray-300" />}
            />
          </div>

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
                <Icon icon="ph:kanban-light" className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 ${viewMode === "list" ? "bg-light" : ""}`}
              >
                <Icon icon="ph:list-bullets" className="w-5 h-5" />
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
                        published_at={card.published_at}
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
                <div className="flex items-center gap-1 text-blue-600 text-sm">
                  <Icon icon="ph:magic-wand-fill" className="w-4 h-4" />
                  <span>Smart Pick</span>
                </div>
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
                <div className="flex items-center gap-1 text-blue-600 text-sm">
                  <Icon icon="ph:magic-wand-fill" className="w-4 h-4" />
                  <span>Smart Pick</span>
                </div>
              </div>
              <div className="space-y-4 max-h-[500px] overflow-y-auto">
                <CardGrid columns={1} gap={6}>
                  {similarListsData.map((list) => (
                    <ListCard
                      key={list.id}
                      title={list.name}
                      id={list.id}
                      published_at={list.published_at}
                      description={list.notes}
                      reactions={list.likes}
                      saves={list.saves}
                      shares={list.shared_with.length}
                      is_pinned={list.isPinned}
                      is_liked={list.is_liked}
                      is_saved={list.is_saved}
                      location={list.location}
                      account={list.account}
                      category={list.category}
                      is_followed={false}
                    />
                  ))}
                </CardGrid>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Loading State */}
            {isLoading && (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
                  <p className="text-gray-500">Loading Lists...</p>
                </div>
              </div>
            )}

            {/* Error State */}
            {error && !isLoading && (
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
            {!isLoading && !error && (!list || list.length === 0) && (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <Icon
                    icon="ph:folder-open"
                    className="w-16 h-16 text-gray-300"
                  />
                  <p className="text-gray-500 font-medium">No Lists found</p>
                  <p className="text-gray-400 text-sm">
                    {activeTab === "my-lists"
                      ? "Create your first list to get started"
                      : `No ${tabs.find((t) => t.id === activeTab)?.label.toLowerCase()} available`}
                  </p>
                </div>
              </div>
            )}
            {!isLoading && !error && list && list.length > 0 && (
              <CardGrid columns={3} gap={6} viewMode={viewMode}>
                {list.map((card) => (
                  <ListCard
                    key={card.id}
                    title={card.name}
                    id={card.id}
                    published_at={card.published_at}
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
                  />
                ))}
              </CardGrid>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ProfileList;
