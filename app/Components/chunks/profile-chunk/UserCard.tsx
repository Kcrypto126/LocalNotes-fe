import { Icon } from "@iconify/react";
import React from "react";


interface UserCardProps {
  user: {
    name: string;
    avatar: string;
    followers: number;
    interactions: string;
    listCount: number;
    color: string;
  };
}

const UserCard: React.FC<UserCardProps> = ({ user }) => {
  return (
    <div className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg">
      <div className="flex items-center gap-3">
        <div 
          className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold ${user.color}`}
        >
          {user.avatar}
        </div>
        <div>
          <div className="font-medium text-gray-900 text-sm">{user.name}</div>
          <div className="text-xs text-gray-500">{user.followers} followers</div>
          <div className="flex items-center gap-1 text-xs text-gray-500 mt-1">
            <Icon icon="ph:heart-fill" className="w-3 h-3 text-red-500" />
            <Icon icon="ph:thumbs-up-fill" className="w-3 h-3 text-blue-500" />
            <span className="font-medium text-gray-700">{user.interactions}</span>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-500">{user.listCount} List</span>
        <button className="px-4 py-1.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
          Follow
        </button>
      </div>
    </div>
  );
};

export default UserCard