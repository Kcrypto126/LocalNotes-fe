import React, {useState} from "react";
import { Icon } from "@iconify/react";
import EditProfileModal from "./ProfileModal";

interface ProfileHeaderProps {
  name: string;
  lists: string;
  followers: number;
  following: number;
  likes: string;
  bio: string;
  externalLinks?: { platform: string; url: string }[];
  isView?:boolean;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  name,
  lists,
  followers,
  following,
  likes,
  bio,
  externalLinks = [],
  isView
}) => {
  const [openModal, setOpenModal] = useState(false);
  return (
    <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-sm">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Left: Avatar + Info */}
        <div className="flex items-start gap-4">
          {/* Avatar */}
          <div className="h-16 w-16 rounded-xl bg-[#1E2A78] flex items-center justify-center text-white text-2xl font-bold">
            {name.charAt(0).toUpperCase()}
          </div>

          {/* Name and badges */}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold text-gray-900">{name}</h1>
              <Icon
                icon="mdi:check-decagram"
                className="text-blue-500"
                width={20}
                height={20}
              />
              <button className="hover:text-gray-700" onClick={()=> setOpenModal(true)}>
                <Icon icon="mdi:pencil-outline" width={18} height={18} />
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
      <div className="flex items-center justify-between flex-wrap mt-6 text-gray-700">
        <div className="flex items-center flex-wrap justify-between gap-6">
        <div className="flex items-center gap-2">
          <Icon icon="mdi:view-list" width={18} height={18} />
          <span className="font-semibold">{lists}</span>
          <span className="text-gray-500">Lists</span>
        </div>

        <div className="flex items-center gap-2">
          <Icon icon="mdi:account-group-outline" width={18} height={18} />
          <span className="font-semibold">{followers}</span>
          <span className="text-gray-500">Followers</span>
        </div>

        <div className="flex items-center gap-2">
          <Icon icon="mdi:account-outline" width={18} height={18} />
          <span className="font-semibold">{following}</span>
          <span className="text-gray-500">Following</span>
        </div>

        <div className="flex items-center gap-2">
          <Icon icon="mdi:heart-outline" width={18} height={18} />
          <span className="font-semibold">{likes}</span>
          <span className="text-gray-500">Likes</span>
        </div>
        </div>

        {externalLinks.length > 0 && (
        <div className="mt-4 flex items-center gap-3">
          <a
            href="#"
            className="text-blue-600 text-sm font-medium hover:underline"
          >
            External profile link
          </a>

          {externalLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5"
            >
              <Icon
                icon={
                  link.platform === "linkedin"
                    ? "mdi:linkedin"
                    : link.platform === "facebook"
                    ? "mdi:facebook"
                    : "flat-color-icons:google"
                }
                width={20}
                height={20}
                className="text-[#1877F2]"
              />
            </a>
          ))}
        </div>
      )}
      </div>

      {/* Bio */}
      <p className="mt-6 text-gray-700 leading-relaxed text-[15px]">{bio}</p>
      {openModal &&
        <EditProfileModal 
        isOpen={openModal}
        onClose={()=> setOpenModal(false)}
        currentBio={bio}
        currentName={name}
        />
      }
    </div>
  );
};

export default ProfileHeader;
