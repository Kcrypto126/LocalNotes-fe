import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import { useParams, useNavigate } from "react-router";
import accountServices from "~/http/account-api/account.services";
import listService from "~/http/list-api/list.service";
import { type profileItemDAO } from "~/http/account-api/types";
import { type ListItemDAO } from "~/http/list-api/types";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";

interface ExternalLink {
  platform: string;
  url: string;
}

const ProfilePage: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [sortBy, setSortBy] = useState("Top Engaged List");
  const [profileData, setProfileData] = useState<profileItemDAO | null>(null);
  const [lists, setLists] = useState<ListItemDAO[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProfileData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Fetch profile data
        const profileResponse = id
          ? await accountServices.fetchOtherUser(id)
          : await accountServices.fetchUser();

        if (profileResponse.data?.data) {
          setProfileData(profileResponse?.data?.data);
        } else {
          throw new Error(
            profileResponse?.data?.message || "Failed to fetch profile"
          );
        }

        // Fetch user lists
        const listsResponse = id
          ? await listService.fetchUserLists(id)
          : await listService.fetchLists();

        if (Array.isArray(listsResponse.data?.data)) {
          setLists(listsResponse?.data?.data);
        } else {
          throw new Error("Failed to fetch lists");
        }
      } catch (err) {
        console.error("Error fetching profile data:", err);
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };

    fetchProfileData();
  }, [id]);


  // Helper function to get icon based on category
  const getIconForCategory = (category: string) => {
    const iconMap: { [key: string]: string } = {
      food: "mdi:silverware-fork-knife",
      travel: "mdi:ferris-wheel",
      entertainment: "mdi:movie-open",
      shopping: "mdi:shopping",
      nature: "mdi:tree",
      default: "mdi:view-list",
    };
    return iconMap[category?.toLowerCase()] || iconMap.default;
  };

  // Helper function to get icon background color based on category
  const getIconBgForCategory = (category: string) => {
    const bgMap: { [key: string]: string } = {
      food: "bg-pink-100",
      travel: "bg-blue-100",
      entertainment: "bg-purple-100",
      shopping: "bg-green-100",
      nature: "bg-emerald-100",
      default: "bg-gray-100",
    };
    return bgMap[category?.toLowerCase()] || bgMap.default;
  };

  // Helper function to format timestamp
  const formatTimestamp = (timestamp: string) => {
    if (!timestamp) return "Recently";

    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor(
      (now.getTime() - date.getTime()) / (1000 * 60 * 60)
    );

    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)} days ago`;
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <Icon
            icon="svg-spinners:ring-resize"
            className="w-12 h-12 text-blue-500 mx-auto"
          />
          <p className="mt-4 text-gray-600">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <Icon
            icon="mdi:alert-circle-outline"
            className="w-12 h-12 text-red-500 mx-auto"
          />
          <p className="mt-4 text-gray-600">Error: {error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!profileData) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <div className="text-center">
          <Icon
            icon="mdi:account-off-outline"
            className="w-12 h-12 text-gray-400 mx-auto"
          />
          <p className="mt-4 text-gray-600">Profile not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50  px-4 sm:px-6 lg:px-0">
      <div className="bg-white flex items-center gap-x-4 px-[3%] py-1.5">
        <div className="flex items-center gap-x-2 bg-gray-200 px-2 py-1 rounded-xl" onClick={()=> navigate(-1)}>
          <Icon
            icon="mdi:arrow-left"
            className="text-gray-800"
            width={20}
            height={20}
          />
          Back
        </div>
        <span className="flex items-center gap-x-1 text-gray-700">
          Recent Activity Feed /<p className="font-bold text-black">View User</p>
        </span>
      </div>
      <div className="px-[3%] py-8">
        {/* Profile Header - Updated to match ProfileHeader styling */}
        <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-sm">
          {/* Top Section */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            {/* Left: Avatar + Info */}
            <div className="flex items-start gap-4">
              {/* Avatar */}
              <div className="h-16 w-16 rounded-xl bg-[#1E2A78] flex items-center justify-center text-white text-2xl font-bold">
                {profileData.name.charAt(0).toUpperCase()}
              </div>

              {/* Name and badges */}
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-2xl font-semibold text-gray-900">
                    {profileData.name}
                  </h1>
                  <Icon
                    icon="mdi:check-decagram"
                    className="text-blue-500"
                    width={20}
                    height={20}
                  />
                  <button className="px-4 py-1.5 text-sm border border-orange-400 text-orange-500 rounded-full hover:bg-orange-50 transition">
                    Follow
                  </button>
                </div>

                <button className="mt-2 inline-flex items-center gap-2 px-3 py-1.5 text-sm border border-gray-300 rounded-full hover:bg-gray-50 transition">
                  <span className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 w-4 rounded-full"></span>
                  <span>Personalization Settings</span>
                </button>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between mt-6 text-gray-700">
            <div className="flex items-center justify-between gap-6">
              <div className="flex items-center gap-2">
                <Icon icon="mdi:view-list" width={18} height={18} />
                <span className="font-semibold">{profileData.list_count}</span>
                <span className="text-gray-500">Lists</span>
              </div>

              <div className="flex items-center gap-2">
                <Icon icon="mdi:account-group-outline" width={18} height={18} />
                <span className="font-semibold">
                  {profileData.followers_count}
                </span>
                <span className="text-gray-500">Followers</span>
              </div>

              <div className="flex items-center gap-2">
                <Icon icon="mdi:account-outline" width={18} height={18} />
                <span className="font-semibold">
                  {profileData.followed_count}
                </span>
                <span className="text-gray-500">Following</span>
              </div>

              <div className="flex items-center gap-2">
                <Icon icon="mdi:heart-outline" width={18} height={18} />
                <span className="font-semibold">{profileData.total_likes}</span>
                <span className="text-gray-500">Likes</span>
              </div>
            </div>

            {/* External Links */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                className="text-blue-600 text-sm font-medium hover:underline"
              >
                External profile link
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                className="p-1.5"
              >
                <Icon
                  icon="mdi:linkedin"
                  width={20}
                  height={20}
                  className="text-[#1877F2]"
                />
              </a>
            </div>
          </div>

          {/* Bio */}
          <p className="mt-6 text-gray-700 leading-relaxed text-[15px]">
            {profileData.bio || "No bio available"}
          </p>
        </div>

        {/* Public Lists Section */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm mt-8">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-center mb-2">
              PUBLIC LISTS
            </h2>
            <p className="text-center text-gray-500 text-sm">
              These are all the public lists that users have created.
            </p>
          </div>

          {/* Filters and Sort */}
          <div className="p-6 border-gray-200">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3 w-full md:w-auto">
                <span className="text-sm text-gray-600">Filter by:</span>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:grid" width={16} height={16} />
                  Category
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:map-marker" width={16} height={16} />
                  Location
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:chart-line" width={16} height={16} />
                  Status
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-sm text-gray-600">Sort by:</span>
                <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 text-sm">
                  <Icon icon="mdi:sort" width={16} height={16} />
                  {sortBy}
                  <Icon icon="mdi:chevron-down" width={16} height={16} />
                </button>
                <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={`p-2 ${viewMode === "grid" ? "bg-orange-100 text-orange-600" : "bg-white text-gray-600"}`}
                  >
                    <Icon icon="ph:kanban-light" width={20} height={20} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={`p-2 ${viewMode === "list" ? "bg-orange-100 text-orange-600" : "bg-white text-gray-600"}`}
                  >
                    <Icon icon="ph:list-bullets" width={20} height={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Lists Grid */}
          <div className="p-6">
            {lists.length === 0 ? (
              <div className="text-center py-12">
                <Icon
                  icon="mdi:view-list-outline"
                  className="w-16 h-16 text-gray-300 mx-auto mb-4"
                />
                <p className="text-gray-500 text-lg">No lists found</p>
                <p className="text-gray-400 text-sm mt-2">
                  This user hasn't created any public lists yet.
                </p>
              </div>
            ) : (
<CardGrid columns={3} gap={6} viewMode={viewMode}>
                {lists?.map((card) => (
                  <ListCard
                    key={card.id}
                    title={card.name}
                    id={card.id}
                    published_at={card.published_at}
                    description={card.notes}
                    reactions={card.likes}
                    saves={card.saves}
                    is_liked={card.is_liked}
                    is_saved={card.is_saved}
                    shares={card.shared_with.length}
                    is_pinned={card.isPinned}
                    location={card.location}
                    category={card.category}
                    account={card.account}
                    is_followed={card.account_is_followed}
                  />
                ))}
</CardGrid>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
