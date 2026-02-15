import { Icon } from "@iconify/react";
import React from "react";
import { useState } from "react";
import accountServices from "~/http/account-api/account.services";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";

interface UserCardProps {
  name: string;
  avatar: string;
  followers: number;
  color?: string;
  is_followed: boolean;
  id: string;
  onFollowChange?: (id: string, newFollowState: boolean) => void; 
}

const EngagedCreator: React.FC<UserCardProps> = ({
  name,
  avatar,
  followers,
  is_followed,
  color,
  id,
  onFollowChange,
}: UserCardProps) => {
  const [followLoading, setFollowLoading] = useState<string | null>(null);
  const [localFollowState, setLocalFollowState] = useState(is_followed);
  const letter = name.charAt(0);
  const {user} = useUserStore()
  const isBusiness = user?.account_type === "business";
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

      onFollowChange?.(userId, newFollowState);
    } catch (err) {
      console.error(`Failed to toggle follow for user ${userId}:`, err);
 
      setLocalFollowState(localFollowState);
    } finally {
      setFollowLoading(null);
    }
  };

  return (
    <div className="p-3 hover:bg-gray-50 rounded-xl shadow-lg transition-colors duration-200 max-h-[108px]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to={PATHS.DASHBOARD.OTHERPROFILE.url.replace(":id", id)}>
            {avatar ? (
                <div className="overflow-clip rounded-full w-10 h-10">
                  <img src={avatar} alt="" className="w-full h-full object-cover" />
                </div>
            ): (
                <div
              className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${color || "bg-primary"}`}
            >
              {letter}
            </div>
            )}
          </Link>
          <div>
            <div className="font-medium text-gray-900 text-sm">{name}</div>
            <div className="text-xs text-gray-500">
              {followers.toLocaleString()} follower{followers !== 1 ? "s" : ""}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
              onClick={() => toggleFollow(id)}
              disabled={followLoading === id}
              className={`px-4 py-1.5 flex items-center gap-x-3 text-sm transition-colors duration-200 ${
                localFollowState ? "bg-white text-green-500" : "text-gray-500"
              } ${followLoading === id ? "opacity-50 cursor-not-allowed" : ""}`}
            >
              {localFollowState ? null : (
                <Icon icon="ic:twotone-plus" className="text-gray-500" />
              )}
              {followLoading === id ? (
                <Icon icon="svg-spinners:ring-resize" className="w-4 h-4" />
              ) : localFollowState ? (
                "Following"
              ) : (
                "Follow"
              )}
            </button>
        </div>
      </div>
      <div className="flex items-center justify-between w-11/12 mx-auto mt-3">
        <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
          <span className="flex items-center">
            <Icon icon="ph:thumbs-up-fill" className="text-blue-500 w-4 h-4" />
            <Icon
              icon="mdi:heart"
              width="16"
              height="16"
              style={{ color: "#FF5454" }}
              className="-ml-2"
            />
          </span>
          {is_followed ? `You and ${followers} others follow` : `${followers} people follow`}
        </div>

      </div>
    </div>
  );
};

export default EngagedCreator;
