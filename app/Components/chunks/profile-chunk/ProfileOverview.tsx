import React, { useState, useRef } from "react";
import { Icon } from "@iconify/react";
import EditProfileModal from "./ProfileModal";
import accountServices from "~/http/account-api/account.services";
import { useUserStore } from "~/stores/UserStore";

interface ProfileHeaderProps {
  name: string;
  lists: string;
  followers: number;
  following: number;
  likes: string;
  bio: string;
  externalLinks?: { platform: string; url: string }[];
  isView?: boolean;
  profile_image_url?: string;
}

const ProfileHeader: React.FC<ProfileHeaderProps> = ({
  name,
  lists,
  followers,
  following,
  likes,
  bio,
  externalLinks = [],
  profile_image_url,
  isView,
}) => {
  const [openModal, setOpenModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { updateUser } = useUserStore();

  const updateImage = async (file: File) => {
    setUploading(true);
    try {
      // Create FormData for file upload
      const formData = new FormData();
      formData.append("profile_image", file);

      const { data, error } = await accountServices.updateAccountImage(formData);
      
      if (data) {
        console.log("Image uploaded successfully:", data);
        updateUser(data.data);
      }

      if (error) {
        console.error("Error uploading image:", error);
      }
    } catch (err) {
      console.error("Upload failed:", err);
    } finally {
      setUploading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!validTypes.includes(file.type)) {
      alert("Please select a valid image file (JPEG, PNG, or WebP)");
      return;
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024;
    if (file.size > maxSize) {
      alert("File size must be less than 5MB");
      return;
    }

    updateImage(file);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="bg-white rounded-xl p-6 md:p-10 border border-gray-200 shadow-sm">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
      />

      {/* Top Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        {/* Left: Avatar + Info */}
        <div className="flex items-start gap-4">
          {/* Avatar - clickable to upload */}
          <button
            onClick={triggerFileInput}
            disabled={uploading}
            className="relative group disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {profile_image_url ? (
              <img
                src={profile_image_url}
                alt={name}
                className="h-16 w-16 rounded-xl object-cover"
              />
            ) : (
              <div className="h-16 w-16 rounded-xl bg-[#1E2A78] flex items-center justify-center text-white text-2xl font-bold">
                {name.charAt(0).toUpperCase()}
              </div>
            )}

            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-black/50 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              {uploading ? (
                <Icon icon="svg-spinners:ring-resize" className="text-white w-6 h-6" />
              ) : (
                <Icon icon="mdi:camera" className="text-white w-6 h-6" />
              )}
            </div>
          </button>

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
              <button
                className="hover:text-gray-700"
                onClick={() => setOpenModal(true)}
              >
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

      {/* Rest of component unchanged... */}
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
      {openModal && (
        <EditProfileModal
          isOpen={openModal}
          onClose={() => setOpenModal(false)}
          currentBio={bio}
          currentName={name}
        />
      )}
    </div>
  );
};

export default ProfileHeader;