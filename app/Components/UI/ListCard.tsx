import { Icon } from "@iconify/react";
import {
  type Location,
  type Item,
} from "~/http/list-api/types";
import { useState, useEffect, useRef } from "react";
import listService from "~/http/list-api/list.service";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useUserStore } from "~/stores/UserStore";
import accountServices from "~/http/account-api/account.services";
import { useListStore } from "~/stores/listStore";
import { Link, useNavigate, useLocation } from "react-router";
import { PATHS } from "~/router/path";
import recommendationsService from "~/http/recommendations-api/recommendations.service";
import { type similarUserScore } from "~/http/recommendations-api/types";
import { useSimilarScores } from "~/utils/misc/useSimilarScores";

interface CardProps {
  id: string;
  isMap?:boolean;
  title: string;
  published_at: string;
  description: string;
  reactions: number;
  saves: number;
  shares: number;
  location: Location;
  category: string;
  is_pinned?: boolean;
  onPinChange?: (id: string, newPinnedState: boolean) => void;
  isLoading?: any;
  is_saved: boolean;
  is_liked: boolean;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  personality_color: {
    [color: string]: number;
  };
  is_followed: boolean;
  tags?: Item[];
}

const ListCard: React.FC<CardProps> = ({
  id,
  title,
  published_at,
  description,
  reactions,
  saves,
  shares,
  isLoading,
  location,
  category,
  is_pinned = false,
  is_liked,
  is_saved,
  is_followed,
  account,
  onPinChange,
  isMap,
  personality_color,
  tags,
}) => {
  const [pinnedLoading, setPinnedLoading] = useState<string | null>(null);
  const [likeLoading, setLikeLoading] = useState<string | null>(null);
  const [saveLoading, setSaveLoading] = useState<string | null>(null);
  const { user } = useUserStore();
  const [localPinnedState, setLocalPinnedState] = useState(is_pinned);
  const [localLikedState, setLocalLikedState] = useState(is_liked);
  const [localSavedState, setLocalSavedState] = useState(is_saved);
  const [followLoading, setFollowLoading] = useState<string | null>(null);
  const [localFollowState, setLocalFollowState] = useState(is_followed);
  const [localReactions, setLocalReactions] = useState(reactions);
  const [localSaves, setLocalSaves] = useState(saves);
  const [showOptions, setShowOptions] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const pageLocation = useLocation()
  const h = useListStore();
  const navigate = useNavigate();
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setShowOptions(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleDelete = async () => {
    if (isDeleting) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this draft?",
    );
    if (!confirmDelete) return;

    setIsDeleting(true);
    try {
      await listService.deleteList(id);
      window.location.reload();
    } catch (error) {
      console.error("Failed to delete the list:", error);
      alert("An error occurred while deleting the draft.");
    } finally {
      setIsDeleting(false);
      setShowOptions(false);
    }
  };

  const handleEdit = () => {
    h.openEditForm(id);
    setShowOptions(false);
  };

  const isUser = user?.id === account.id;

const {similarScores} = useSimilarScores(account.id)

  const gradientStops = Object.entries(personality_color || {})
    .sort(([, a], [, b]) => b - a)
    .map(([color]) => color);

  const gradientStyle =
    gradientStops.length === 0
      ? { background: "#9ca3af" }
      : {
          background: `linear-gradient(135deg, ${gradientStops.slice(2, 4).join(", ")})`,
        };
  const gradientStyle2 =
    gradientStops.length === 0
      ? { background: "#9ca3af" }
      : {
          background: `linear-gradient(135deg, ${gradientStops.slice(1, 4).join(", ")})`,
        };

  useEffect(() => {
    setLocalPinnedState(is_pinned);
    setLocalLikedState(is_liked);
    setLocalSavedState(is_saved);
    setLocalReactions(reactions);
    setLocalSaves(saves);
  }, [is_pinned, is_liked, is_saved, reactions, saves]);

  const toggleFollow = async (userId: string) => {
    if (followLoading) return;
    setFollowLoading(userId);
    try {
      if (localFollowState) {
        await accountServices.unfollowUser(userId);
      } else {
        await accountServices.followUser(userId);
      }
      setLocalFollowState(!localFollowState);
    } catch (err) {
      console.error(`Failed to toggle follow for user ${userId}:`, err);
    } finally {
      setFollowLoading(null);
    }
  };

  const toggleFavorite = async (id: string) => {
    if (pinnedLoading) return;
    setPinnedLoading(id);
    try {
      if (localPinnedState) {
        await listService.unpinLists(id);
      } else {
        await listService.pinLists(id);
      }
      const newPinnedState = !localPinnedState;
      setLocalPinnedState(newPinnedState);
      onPinChange?.(id, newPinnedState);
    } catch (err) {
      console.error(`Failed to toggle pin for list ${id}:`, err);
    } finally {
      setPinnedLoading(null);
    }
  };

  const handleLike = async (id: string) => {
    if (likeLoading) return;
    setLikeLoading(id);
    try {
      await listService.likeUnlikeList(id);
      const newLikedState = !localLikedState;
      setLocalLikedState(newLikedState);
      setLocalReactions((prev) => (newLikedState ? prev + 1 : prev - 1));
    } catch (err) {
      console.error(`Failed to toggle like for list ${id}:`, err);
    } finally {
      setLikeLoading(null);
    }
  };

  const handleSave = async (id: string) => {
    if (saveLoading) return;
    setSaveLoading(id);
    try {
      await listService.saveUnsaveList(id);
      const newSavedState = !localSavedState;
      setLocalSavedState(newSavedState);
      setLocalSaves((prev) => (newSavedState ? prev + 1 : prev - 1));
    } catch (err) {
      console.error(`Failed to toggle save for list ${id}:`, err);
    } finally {
      setSaveLoading(null);
    }
  };

  const handleSeeMore = () => {
    navigate(`/dashboard/list/${id}`,{
      state:{backgroundLocation: pageLocation}
    });
  };
  const handleProfileClick =()=>{
    navigate(PATHS.DASHBOARD.OTHERPROFILE.url.replace(":id", account.id))
  }

  return (
    <div className={`${isMap ? "h-fit" : "h-full"} max-h-[380px] flex flex-col`}>
      <div className="bg-white rounded-xl flex-1 flex flex-col p-4 shadow-sm border border-gray-100">
        <div className="flex items-start justify-between mb-1 shrink-0">
          <div className="flex items-start space-x-3 flex-1">
            <div
              style={gradientStyle2}
              className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 p-[2.9px] ${isUser ? "hidden" : "block"}`}
            >
              <div className="w-full h-full rounded-full flex items-center justify-center">
                {!isUser ? (
                  <div
                    onClick={handleProfileClick}
                    className="w-full h-full rounded-full flex items-center justify-center"
                  >
                    {account.profile_image === null ? (
                      <div className="bg-primary text-white text-sm z-1 sm:text-base lg:text-lg rounded-full w-full h-full flex items-center justify-center font-semibold">
                        {account.name.charAt(0)}
                      </div>
                    ) : (
                      <img
                        src={account.profile_image}
                        alt={account.name}
                        className="w-full h-full rounded-full object-cover"
                      />
                    )}
                  </div>
                ) : null}
              </div>
            </div>

            <div className="flex flex-col gap-y-1 flex-1">
              {!isUser && (
                <span className="text-xs sm:text-sm lg:text-lg text-black font-bold">
                  {account.name}
                </span>
              )}
              <span className="font-semibold text-xs sm:text-xs lg:text-sm text-gray-400">
                {formatDate(published_at)}
              </span>
            </div>
          </div>

          {/* Action Button */}
          {isUser ? (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={() => setShowOptions(!showOptions)}
                disabled={isDeleting}
                className="p-1 hover:bg-gray-100 rounded-full transition-colors disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <Icon
                    icon="svg-spinners:ring-resize"
                    className="w-5 h-5 text-gray-400"
                  />
                ) : (
                  <Icon
                    icon="ph:dots-three-outline-vertical-fill"
                    className="w-5 h-5 text-gray-500"
                  />
                )}
              </button>

              {showOptions && !isDeleting && (
                <div className="absolute right-0 mt-2 w-32 bg-white border border-gray-100 rounded-lg shadow-lg z-10 py-1">
                  <button
                    onClick={handleEdit}
                    className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 flex items-center gap-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={handleDelete}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 flex items-center gap-2"
                  >
                    Delete
                  </button>
                  <button
                    onClick={() => toggleFavorite(id)}
                    disabled={pinnedLoading === id}
                    className="w-full text-left px-4 py-2 text-sm text-primary hover:bg-red-50 flex items-center gap-2"
                  >
                    Pin
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              onClick={() => toggleFollow(account.id)}
              disabled={followLoading === account.id}
              className={`px-2 sm:px-4 py-1 sm:py-1.5 flex items-center gap-x-2 sm:gap-x-3 text-xs sm:text-sm transition-colors duration-200 shrink-0 ${
                localFollowState ? "bg-white text-green-500" : "text-gray-500"
              } ${followLoading === account.id ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {localFollowState ? null : (
                <Icon
                  icon="ic:twotone-plus"
                  className="text-gray-500 w-3 h-3 sm:w-4 sm:h-4"
                />
              )}
              {followLoading === account.id ? (
                <Icon
                  icon="svg-spinners:ring-resize"
                  className="w-3 h-3 sm:w-4 sm:h-4"
                />
              ) : localFollowState ? (
                <span className="hidden sm:inline">Following</span>
              ) : (
                <span className="hidden sm:inline">Follow</span>
              )}
            </button>
          )}
        </div>

        <h3 className="font-bold text-gray-900 text-sm sm:text-base lg:text-xl mb-2 line-clamp-2 shrink-0">
          {title}
        </h3>

        <div className="flex flex-col">
          <div className="flex items-start gap-x-2">
            <div
              className="flex-1 text-gray-600 text-xs sm:text-sm h-12 overflow-hidden line-clamp-3"
              dangerouslySetInnerHTML={{ __html: description }}
            />
          </div>
          <button
            onClick={handleSeeMore}
            className="text-blue-500 hover:underline text-xs sm:text-sm w-fit"
          >
            See more...
          </button>
        </div>

        <div className="shrink-0 border-t border-gray-200 pt-2 mb-2 sm:my-3">
          <div className="flex items-center space-x-2 sm:space-x-4 text-xs sm:text-sm text-gray-500 flex-wrap gap-y-2">
            <div className="flex items-center space-x-1">
              <button
                onClick={() => handleLike(id)}
                disabled={likeLoading === id}
                className={`flex items-center space-x-1 ${
                  likeLoading === id ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {likeLoading === id ? (
                  <Icon
                    icon="svg-spinners:ring-resize"
                    className="w-3 h-3 sm:w-4 sm:h-4 text-blue-500"
                  />
                ) : localLikedState ? (
                  <span className="flex items-center">
                    <Icon
                      icon="mdi:heart"
                      width="12"
                      height="12"
                      className="sm:w-4 sm:h-4 -ml-1 sm:-ml-2"
                      style={{ color: "#FF5454" }}
                    />
                  </span>
                ) : (
                  <span className="flex items-center">
                    <Icon
                      icon="mdi:heart-outline"
                      width="12"
                      height="12"
                      className="sm:w-4 sm:h-4 -ml-1 sm:-ml-2"
                      style={{ color: "#999" }}
                    />
                  </span>
                )}
              </button>
              <span className="text-xs">
                {localReactions}{" "}
                {localReactions !== 1 ? "reactions" : "reaction"}
              </span>
            </div>

            <div className="flex items-center space-x-1 sm:space-x-2">
              <button
                onClick={() => handleSave(id)}
                disabled={saveLoading === id}
                className={`flex items-center space-x-1 ${
                  saveLoading === id ? "opacity-50 cursor-not-allowed" : ""
                }`}
              >
                {saveLoading === id ? (
                  <Icon
                    icon="svg-spinners:ring-resize"
                    className="w-3 h-3 sm:w-4 sm:h-4"
                  />
                ) : localSavedState ? (
                  <Icon
                    icon="ph:bookmark-fill"
                    className="w-3 h-3 sm:w-4 sm:h-4 text-primary"
                  />
                ) : (
                  <Icon
                    icon="ph:bookmark-light"
                    className="w-3 h-3 sm:w-4 sm:h-4 text-gray-400"
                  />
                )}
              </button>
              <span className="text-xs">{localSaves} saved</span>
            </div>

            <div className="ml-auto text-xs">
              {shares} {shares !== 1 ? "shares" : "share"}
            </div>
          </div>
        </div>

        {/* Tags - Always Bottom */}
        <div className="flex items-center justify-between mt-1.5">
          <div className="flex flex-wrap gap-1 sm:gap-2 shrink-0">
          <span
            style={gradientStyle}
            className="rounded-md py-0.5 text-xs px-2 sm:px-3 text-white"
          >
            Personality
          </span>
          <span className="px-2 sm:px-3 py-0.5 rounded text-xs text-gray-500 bg-gray-200 flex items-center gap-1">
            <Icon
              icon="ph:map-pin-fill"
              className="w-2.5 h-2.5 sm:w-3 sm:h-3"
            />
            {location.country}
          </span>
          <span>
            {!isUser && similarScores && (
              <span className="text-xs">
                {similarScores.reason.overall_score.toFixed(0)}% Match
              </span>
            )}
          </span>
        </div>
          <div>
            {pinnedLoading === id ? (
              <Icon
                icon="svg-spinners:ring-resize"
                className="w-4 h-4 sm:w-5 sm:h-5"
              />
            ) : localPinnedState ? (
              <Icon
                icon="ph:push-pin-fill"
                className="w-4 h-4 sm:w-5 sm:h-5 text-primary"
              />
            ) : (
              <Icon
                icon="ph:push-pin-light"
                className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500"
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListCard;