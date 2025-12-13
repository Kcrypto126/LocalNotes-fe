import { Icon } from "@iconify/react";
import { type Tag, type Location } from "~/http/list-api/types";
import { useState, useEffect } from "react";
import listService from "~/http/list-api/list.service";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useUserStore } from "~/stores/UserStore";
import accountServices from "~/http/account-api/account.services";

// Reusable Card Component
interface CardProps {
  id: string;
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
  is_followed:boolean;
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
  const isUser = user?.id === account.id;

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
  
        // Update local state
        const newFollowState = !localFollowState;
        setLocalFollowState(newFollowState);
  
        // // Notify parent component if callback provided
        // onFollowChange?.(userId, newFollowState);
      } catch (err) {
        console.error(`Failed to toggle follow for user ${userId}:`, err);
        // Revert local state on error
        setLocalFollowState(localFollowState);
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

      setLocalPinnedState(localPinnedState);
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

      setLocalLikedState(localLikedState);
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
      setLocalSavedState(localSavedState);
    } finally {
      setSaveLoading(null);
    }
  };

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start space-x-3">
          <div>
            <div className="flex gap-x-4 items-center text-gray-500 text-sm">
               <div>
                {!isUser ? (
                account.profile_image === null ? (
                  <div className="bg-primary text-white text-2xl rounded-full px-4 py-2">
                    {account.name.charAt(0)}
                  </div>
                ) : (
                  <img src={account.profile_image} alt="" />
                )
              ) : (<></>)}
              </div>
              <div className="flecx flex-col gap-y-2">
                <div>
                  {!isUser ? (<span className="text-lg text-black font-bold">{account.name}</span>):(<></>)}
                </div>
              <span className="font-semibold">{formatDate(published_at)}</span>
              </div>
            </div>
            <h3 className="font-semibold text-gray-900 mt-6">{title}</h3>
          </div>
        </div>
        {isUser ? (
          <button
            onClick={() => toggleFavorite(id)}
            disabled={pinnedLoading === id}
            className={`p-1 rounded transition-colors ${
              localPinnedState
                ? "text-red-500 hover:text-red-600"
                : "text-gray-400 hover:text-gray-600"
            } ${pinnedLoading === id ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {pinnedLoading === id ? (
              <Icon icon="svg-spinners:ring-resize" className="w-5 h-5" />
            ) : localPinnedState ? (
              <Icon icon="ph:push-pin-fill" className="w-5 h-5 text-primary" />
            ) : (
              <Icon
                icon="ph:push-pin-light"
                className="w-5 h-5 text-gray-500"
              />
            )}
          </button>
        ) : (
          <button
            onClick={() => toggleFollow(id)}
            disabled={followLoading === id}
            className={`px-4 py-1.5 flex items-center gap-x-3 text-sm transition-colors duration-200 ${
              localFollowState
                ? " bg-white text-green-500 "
                : "text-gray-500"
            } ${followLoading === id ? "opacity-50 cursor-not-allowed" : ""}`}
          >
            {localFollowState ? (<></>) : (<Icon icon="ic:twotone-plus" className="text-gray-500"/>)}
            {followLoading === id ? (
              <Icon icon="svg-spinners:ring-resize" className="w-4 h-4" />
            ) : localFollowState ? (
              "Following"
            ) : (
              "Follow"
            )}
          </button>
        )}
      </div>

      {/* Description */}
      <div className="mb-4">
        <div
          className="w-full h-fit text-gray-600 text-sm mb-2 max-h-[75px] overflow-hidden text-ellipsis line-clamp-2 tiptap-editor"
          dangerouslySetInnerHTML={{ __html: description }}
        />
        <button className="text-blue-500 hover:underline text-sm">
          See more...
        </button>
      </div>

      <div className="border-b border-gray-200 w-full my-2"></div>

      {/* Stats */}
      <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
        {/* Like button and reaction count */}
        <div className="flex items-center space-x-2">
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
                className="w-4 h-4 text-blue-500"
              />
            ) : localLikedState ? (
              <span className="flex items-center">
                <Icon
                  icon="ph:thumbs-up-fill"
                  className="text-blue-500 w-4 h-4"
                />
                <Icon
                  icon="mdi:heart"
                  width="16"
                  height="16"
                  style={{ color: "#FF5454" }}
                  className="-ml-2"
                />
              </span>
            ) : (
              <span className="flex items-center">
                <Icon
                  icon="ph:thumbs-up-light"
                  className="text-gray-400 w-4 h-4"
                />
                <Icon
                  icon="mdi:heart-outline"
                  width="16"
                  height="16"
                  style={{ color: "#999" }}
                  className="-ml-2"
                />
              </span>
            )}
          </button>
          <span>
            {localReactions} reaction{localReactions !== 1 ? "s" : ""}
          </span>
        </div>

        {/* Save button and save count */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => handleSave(id)}
            disabled={saveLoading === id}
            className={`flex items-center space-x-1 ${
              saveLoading === id ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            {saveLoading === id ? (
              <Icon icon="svg-spinners:ring-resize" className="w-4 h-4" />
            ) : localSavedState ? (
              <Icon icon="ph:bookmark-fill" className="w-4 h-4 text-primary" />
            ) : (
              <Icon
                icon="ph:bookmark-light"
                className="w-4 h-4 text-gray-400"
              />
            )}
          </button>
          <span>{localSaves} saved</span>
        </div>

        {/* Share count */}
        <div className="ml-auto">
          <span>
            {shares} share{shares !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        <span className="px-2 py-1 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
          <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-1" />
          {location.country}
        </span>
      </div>
    </div>
  );
};

export default ListCard;
