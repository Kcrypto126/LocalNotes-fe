import { Icon } from "@iconify/react";
import React from "react";



interface ActivityItemProps {
  user: {
    name: string;
    avatar: string;
    time: string;
    location: string;
  };
  listTitle: string;
  items: Array<{
    id: string;
    title: string;
    description: string;
  }>;
  likes: number;
  shares: number;
  likedBy: string[];
}

const ProfileActivityItem: React.FC<ActivityItemProps> = ({ user, listTitle, items, likes, shares, likedBy }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
      {/* User Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-orange-500 flex items-center justify-center text-white font-semibold text-lg">
            {user.avatar}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-gray-900">{user.name}</span>
              <button className="text-sm text-blue-600 hover:text-blue-700">Follow</button>
              <span className="text-sm text-gray-500">updated</span>
              <a href="#" className="text-sm text-blue-600 hover:underline font-medium">{listTitle}</a>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
              <span>{user.time}</span>
              <Icon icon="ph:map-pin-fill" className="w-4 h-4" />
              <span>{user.location}</span>
            </div>
          </div>
        </div>
        <button className="text-gray-400 hover:text-gray-600">
          <Icon icon="ph:dots-three" className="w-6 h-6" />
        </button>
      </div>

      {/* List Items Grid */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        {items.map((item) => (
          <div key={item.id} className="border border-gray-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-white font-semibold ${
                item.id === '1' ? 'bg-red-500' : item.id === '2' ? 'bg-teal-500' : item.id === '3' ? 'bg-blue-500' : 'bg-orange-500'
              }`}>
                {item.id}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-medium text-gray-900 text-sm">{item.title}</h4>
                  <div className={`w-1 h-8 rounded ${
                    item.id === '1' ? 'bg-red-500' : item.id === '2' ? 'bg-teal-500' : item.id === '3' ? 'bg-blue-500' : 'bg-orange-500'
                  }`} />
                </div>
                <p className="text-xs text-gray-500 mb-1">4 hours ago</p>
                <p className="text-sm text-gray-600 line-clamp-3">
                  {item.description}{' '}
                  <button className="text-blue-600 hover:underline">See more</button>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Engagement Footer */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-2">
          <div className="flex items-center">
            <Icon icon="ph:heart-fill" className="w-5 h-5 text-red-500" />
            <Icon icon="ph:thumbs-up-fill" className="w-5 h-5 text-blue-500 -ml-2" />
          </div>
          <span className="text-sm text-gray-600">
            <span className="font-medium">{likedBy.join(', ')}</span> and {likes} others like this
          </span>
        </div>
        <span className="text-sm text-gray-600">{shares} shares</span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-4 pt-4 border-t border-gray-100 mt-4">
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <Icon icon="ph:thumbs-up" className="w-5 h-5" />
          <span className="text-sm font-medium">Like</span>
        </button>
        <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
          <Icon icon="ph:share-network" className="w-5 h-5" />
          <span className="text-sm font-medium">Share</span>
        </button>
      </div>
    </div>
  );
};

export default ProfileActivityItem