import { Icon } from "@iconify/react";
import React, { useState } from "react";
import accountServices from "~/http/account-api/account.services";
import { Link } from "react-router";
import { PATHS } from "~/router/path";
import { useUserStore } from "~/stores/UserStore";

interface BusinessLocation {
  city?: string;
  region?: string;
  country?: string;
  latitude?: number;
  longitude?: number;
}

interface EngagedCreatorProps {
  name: string;
  avatar: string;
  followers?: number;
  color?: string;
  is_followed?: boolean;
  id: string;
  onFollowChange?: (id: string, newFollowState: boolean) => void;
  /** Determines which data shape / UI variant to use */
  entityType: "people" | "business";
  // Business-only extras
  businessType?: string;
  location?: BusinessLocation;
  contactEmail?: string;
  status?: string;
}

const SearchCreator: React.FC<EngagedCreatorProps> = ({
  name,
  avatar,
  followers = 0,
  is_followed = false,
  color,
  id,
  onFollowChange,
  entityType,
  businessType,
  location,
  contactEmail,
  status,
}) => {
  const [followLoading, setFollowLoading] = useState<string | null>(null);
  const [localFollowState, setLocalFollowState] = useState(is_followed);
  const letter = name?.charAt(0) ?? "?";
  const { user } = useUserStore();

  const profilePath =
    entityType === "business"
      ? "" 
      : PATHS.DASHBOARD.OTHERPROFILE.url.replace(":id", id);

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

  // ─── Avatar ───────────────────────────────────────────────────────────────
  const Avatar = () =>
    avatar ? (
      <div className="overflow-clip rounded-full w-10 h-10 shrink-0">
        <img src={avatar} alt={name} className="w-full h-full object-cover" />
      </div>
    ) : (
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold shrink-0 ${
          color || (entityType === "business" ? "bg-blue-500" : "bg-primary")
        }`}
      >
        {letter}
      </div>
    );

  // ─── Business status badge ────────────────────────────────────────────────
  const StatusBadge = () => {
    if (!status) return null;
    const isActive = status.toLowerCase() === "active";
    return (
      <span
        className={`text-xs px-2 py-0.5 rounded-full font-medium ${
          isActive ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"
        }`}
      >
        {status}
      </span>
    );
  };

  // ─── Follow / contact button ──────────────────────────────────────────────
  const ActionButton = () => {
    if (entityType === "business") {
      return contactEmail ? (
        <a
          href={`mailto:${contactEmail}`}
          className="px-3 py-1.5 text-xs bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors flex items-center gap-1"
        >
          <Icon icon="ph:envelope" className="w-3.5 h-3.5" />
          Contact
        </a>
      ) : null;
    }

    return (
      <button
        onClick={() => toggleFollow(id)}
        disabled={followLoading === id}
        className={`px-4 py-1.5 flex items-center gap-x-2 text-sm transition-colors duration-200 ${
          localFollowState ? "bg-white text-green-500" : "text-gray-500"
        } ${followLoading === id ? "opacity-50 cursor-not-allowed" : ""}`}
      >
        {!localFollowState && <Icon icon="ic:twotone-plus" className="text-gray-500" />}
        {followLoading === id ? (
          <Icon icon="svg-spinners:ring-resize" className="w-4 h-4" />
        ) : localFollowState ? (
          "Following"
        ) : (
          "Follow"
        )}
      </button>
    );
  };

  // ─── Bottom meta row ──────────────────────────────────────────────────────
  const MetaRow = () => {
    if (entityType === "business") {
      return (
        <div className="flex items-center justify-between w-11/12 mx-auto mt-3 gap-2 flex-wrap">
          {businessType && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Icon icon="ph:briefcase" className="w-3.5 h-3.5 text-orange-400" />
              {businessType}
            </span>
          )}
          {location?.city && (
            <span className="flex items-center gap-1 text-xs text-gray-500">
              <Icon icon="ph:map-pin" className="w-3.5 h-3.5 text-orange-400" />
              {location.city}
              {location.region ? `, ${location.region}` : ""}
            </span>
          )}
        </div>
      );
    }

    return (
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
          {localFollowState
            ? `You and ${followers} others follow`
            : `${followers} people follow`}
        </div>
      </div>
    );
  };


  return (
    <div className="p-3 hover:bg-gray-50 rounded-xl shadow-lg transition-colors duration-200">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3 min-w-0">
          <Link to={profilePath}>
            <Avatar />
          </Link>
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <Link to={profilePath} className="font-medium text-gray-900 text-sm truncate hover:underline">
                {name}
              </Link>
              {entityType === "business" && <StatusBadge />}
            </div>
            <div className="text-xs text-gray-500">
              {entityType === "business"
                ? businessType || "Business"
                : `${followers.toLocaleString()} follower${followers !== 1 ? "s" : ""}`}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <ActionButton />
        </div>
      </div>
      <MetaRow />
    </div>
  );
};

export default SearchCreator;