import { Icon } from "@iconify/react";
import {
  type BusinessDAO,
  type Location,
  type Item,
} from "~/http/list-api/types";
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
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isUser = user?.id === account.id;
  const sortedColors = Object.entries(personality_color).sort(
    (a: any, b: any) => b[1] - a[1]
  );

  let cummulative = 0;
  const gradientStops = Object.entries(personality_color)
    .map(([color, percentage]) => {
      const start = cummulative;
      cummulative += percentage;
      const end = cummulative;
      return `${color}`;
    })
    .flat();
  console.log(personality_color);
  console.log(sortedColors);
  console.log(gradientStops);

  const gradientStyle = {
    background: `linear-gradient(135deg, ${gradientStops.join(", ")})`,
  };
  console.log(gradientStyle);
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

      const newFollowState = !localFollowState;
      setLocalFollowState(newFollowState);
    } catch (err) {
      console.error(`Failed to toggle follow for user ${userId}:`, err);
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

  const openListModal = () => {
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <>
      <div className="bg-white rounded-xl h-fit max-h-[350px] lg:max-h-[300px] p-6 shadow-sm border border-gray-100 grid grid-rows-[1fr_1.3fr_0.2fr]">
        <div className="flex items-start justify-between mb-2">
          <div className="flex items-start space-x-3">
            <div>
              <div
                className={`flex ${!isUser ? "gap-x-4" : ""} items-center text-gray-500 text-sm`}
              >
                <div>
                  {!isUser ? (
                    account.profile_image === null ? (
                      <div className="bg-primary text-white text-2xl rounded-full px-4 py-2">
                        {account.name.charAt(0)}
                      </div>
                    ) : (
                      <img
                        src={account.profile_image}
                        alt={account.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    )
                  ) : null}
                </div>
                <div className="flex justify-start flex-col gap-y-2">
                  <div>
                    {!isUser ? (
                      <span className="text-lg text-black font-bold">
                        {account.name}
                      </span>
                    ) : null}
                  </div>
                  <span className="font-semibold text-sm text-gray-400">
                    {formatDate(published_at)}
                  </span>
                </div>
              </div>
              <h3 className="font-bold text-gray-900 mt-4 text-xl">{title}</h3>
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
                <Icon
                  icon="ph:push-pin-fill"
                  className="w-5 h-5 text-primary"
                />
              ) : (
                <Icon
                  icon="ph:push-pin-light"
                  className="w-5 h-5 text-gray-500"
                />
              )}
            </button>
          ) : (
            <button
              onClick={() => toggleFollow(account.id)}
              disabled={followLoading === account.id}
              className={`px-4 py-1.5 flex items-center gap-x-3 text-sm transition-colors duration-200 ${
                localFollowState ? "bg-white text-green-500" : "text-gray-500"
              } ${followLoading === account.id ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {localFollowState ? null : (
                <Icon icon="ic:twotone-plus" className="text-gray-500" />
              )}
              {followLoading === account.id ? (
                <Icon icon="svg-spinners:ring-resize" className="w-4 h-4" />
              ) : localFollowState ? (
                "Following"
              ) : (
                "Follow"
              )}
            </button>
          )}
        </div>

        <div className="">
          <div className="mb-2">
            <div
              className="w-full h-fit text-gray-600 text-sm mb-2 max-h-[45px] overflow-hidden text-ellipsis line-clamp-1 tiptap-editor"
              dangerouslySetInnerHTML={{ __html: description }}
            />
            <button
              onClick={openListModal}
              className="text-blue-500 hover:underline text-sm"
            >
              See more...
            </button>
          </div>

          {/* Stats */}
          <div className="border-b border-gray-200 w-full mb-2"></div>
          <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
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
                  <Icon
                    icon="ph:bookmark-fill"
                    className="w-4 h-4 text-primary"
                  />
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
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          <span
            style={gradientStyle}
            className="rounded-md py-0.5 text-sm px-3 text-white"
          >
            {" "}
            Personality Color
          </span>
          <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
            <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-1" />
            {location.country}
          </span>
          {category && (
            <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
              {category}
            </span>
          )}
        </div>
      </div>
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 transition-opacity"
            onClick={closeModal}
          />

          {/* Modal */}
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="relative w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white shadow-xl transition-all">
              <div className="p-6">
                {/* Header */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-start space-x-3">
                    <div>
                      {account.profile_image === null ? (
                        <div className="bg-primary text-white text-2xl rounded-full w-12 h-12 flex items-center justify-center">
                          {account.name.charAt(0)}
                        </div>
                      ) : (
                        <img
                          src={account.profile_image}
                          alt={account.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">
                        {account.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {formatDate(published_at)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {!isUser && (
                      <button
                        onClick={() => toggleFollow(account.id)}
                        disabled={followLoading === account.id}
                        className={`px-4 py-2 text-sm rounded-lg transition-colors duration-200 ${
                          localFollowState
                            ? "bg-green-50 text-green-600 border border-green-200"
                            : "bg-blue-50 text-blue-600 border border-blue-200"
                        } ${followLoading === account.id ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {followLoading === account.id ? (
                          <Icon
                            icon="svg-spinners:ring-resize"
                            className="w-4 h-4"
                          />
                        ) : localFollowState ? (
                          "Following"
                        ) : (
                          "Follow"
                        )}
                      </button>
                    )}
                    <button
                      onClick={closeModal}
                      className="p-2 text-gray-500 hover:text-gray-700 rounded-lg hover:bg-gray-100"
                    >
                      <Icon icon="ph:x" className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Title */}
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  {title}
                </h2>

                {/* Full Description */}
                <div className="mb-6">
                  <div
                    className="text-gray-700 tiptap-editor prose max-w-none"
                    dangerouslySetInnerHTML={{ __html: description }}
                  />
                </div>

                {/* Stats */}
                <div className="flex items-center space-x-6 mb-6 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleLike(id)}
                      disabled={likeLoading === id}
                      className={`flex items-center space-x-2 ${
                        likeLoading === id
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {likeLoading === id ? (
                        <Icon
                          icon="svg-spinners:ring-resize"
                          className="w-5 h-5"
                        />
                      ) : localLikedState ? (
                        <span className="flex items-center">
                          <Icon
                            icon="ph:thumbs-up-fill"
                            className="text-blue-500 w-5 h-5"
                          />
                          <Icon
                            icon="mdi:heart"
                            width="20"
                            height="20"
                            style={{ color: "#FF5454" }}
                            className="-ml-2"
                          />
                        </span>
                      ) : (
                        <span className="flex items-center">
                          <Icon
                            icon="ph:thumbs-up-light"
                            className="text-gray-400 w-5 h-5"
                          />
                          <Icon
                            icon="mdi:heart-outline"
                            width="20"
                            height="20"
                            style={{ color: "#999" }}
                            className="-ml-2"
                          />
                        </span>
                      )}
                    </button>
                    <span className="font-medium">
                      {localReactions} reaction{localReactions !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleSave(id)}
                      disabled={saveLoading === id}
                      className={`flex items-center space-x-2 ${
                        saveLoading === id
                          ? "opacity-50 cursor-not-allowed"
                          : ""
                      }`}
                    >
                      {saveLoading === id ? (
                        <Icon
                          icon="svg-spinners:ring-resize"
                          className="w-5 h-5"
                        />
                      ) : localSavedState ? (
                        <Icon
                          icon="ph:bookmark-fill"
                          className="w-5 h-5 text-primary"
                        />
                      ) : (
                        <Icon
                          icon="ph:bookmark-light"
                          className="w-5 h-5 text-gray-400"
                        />
                      )}
                    </button>
                    <span className="font-medium">{localSaves} saved</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Icon icon="ph:share" className="w-5 h-5 text-gray-400" />
                    <span className="font-medium">
                      {shares} share{shares !== 1 ? "s" : ""}
                    </span>
                  </div>

                  <div className="ml-auto">
                    {isUser && (
                      <button
                        onClick={() => toggleFavorite(id)}
                        disabled={pinnedLoading === id}
                        className={`p-2 rounded-full transition-colors ${
                          localPinnedState
                            ? "text-red-500 hover:text-red-600"
                            : "text-gray-400 hover:text-gray-600"
                        } ${pinnedLoading === id ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {pinnedLoading === id ? (
                          <Icon
                            icon="svg-spinners:ring-resize"
                            className="w-5 h-5"
                          />
                        ) : localPinnedState ? (
                          <Icon
                            icon="ph:push-pin-fill"
                            className="w-5 h-5 text-primary"
                          />
                        ) : (
                          <Icon icon="ph:push-pin-light" className="w-5 h-5" />
                        )}
                      </button>
                    )}
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mb-6">
                  <span
                    style={gradientStyle}
                    className="rounded-md py-0.5 text-sm px-3 text-white"
                  >
                    {" "}
                    Personality Color
                  </span>
                  <span className="px-3 py0.52 rounded-lg text-sm text-gray-600 bg-gray-100 flex items-center">
                    <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-2" />
                    {location !== null && (
                      <div>
                        {location?.city && `${location?.city}, `}
                        {location?.country}
                      </div>
                    )}
                  </span>

                  {category && (
                    <span className="px-3 py-0.5 rounded-lg text-sm text-gray-600 bg-gray-100">
                      {category}
                    </span>
                  )}

                  {tags &&
                    tags.length > 0 &&
                    tags.map((tag) => (
                      <div
                        key={tag.id}
                        className="grid grid-cols-[1fr_1.2fr] items-center justify-between overflow-clip px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg"
                      >
                        <div className="flex col-span-1 items-center gap-4 mb-2">
                          <span className="font-medium text-gray-900 mr-4 text-nowrap">
                            {tag?.business?.name || tag?.unverified_business?.name}
                          </span>
                          <div className="flex gap-2 flex-wrap">
                            {tag?.tags.map((tag) => (
                              <span
                                key={tag.id}
                                className={`px-3 py-1 rounded-md text-sm font-medium text-nowrap`}
                              >
                                {tag.name}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="col-span-1 items-center">
                          <p className="text-sm text-gray-600 text-ellipsis text-wrap text-left w-11/12">
                            {tag.description}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ListCard;
