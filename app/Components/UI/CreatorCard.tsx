import { Icon } from "@iconify/react";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";

interface CreatorCardProps {
  id: string;
  name: string;
  profile_image: string | null;
  followers_count: number;
  is_followed: boolean;
  account_type: string;
  num_lists: number;
  verified?: boolean;
  description?: string;
  people?: string[];
}

const CreatorCard = ({
  id,
  name,
  profile_image,
  followers_count,
  verified= true,
  description,
  people,
}: CreatorCardProps) => {
  const navigate = useNavigate();
  const letter = name.charAt(0);

  const handleProfileClick = () => {
    navigate(PATHS.DASHBOARD.OTHERPROFILE.url.replace(":id", id));
  };

  return (
    <div 
      className="flex items-start gap-4 p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
      onClick={handleProfileClick}
    >
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center shrink-0 overflow-hidden ${
          profile_image ? "" : "bg-primary"
        }`}
      >
        {profile_image ? (
          <img
            src={profile_image}
            alt={name}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-3xl font-bold text-white">{letter}</span>
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 mb-1">
          <h4 className="font-semibold text-gray-900">{name}</h4>
          {verified && (
            <Icon icon="mdi:check-decagram" className="w-4 h-4 text-blue-500" />
          )}
        </div>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{description}</p>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Icon icon="ph:user-fill" className="w-4 h-4" />
          <span>
            {people?.join(", ")} and {followers_count} others follows
          </span>
        </div>
      </div>
    </div>
  );
};

export default CreatorCard;