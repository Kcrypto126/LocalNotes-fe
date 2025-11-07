import { Icon } from "@iconify/react";
import React from "react";

const PlaceCard = ({ letter, bgColor, name, description, shares, people, className }: any) => {
  return (
    <div className={`flex items-start gap-4 p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors ${className}`}>
      <div className={`w-16 h-16 ${bgColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <span className="text-3xl font-bold text-gray-700">{letter}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 mb-1">{name}</h4>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{description}</p>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Icon icon="ph:share-fat-fill" className="w-4 h-4" />
          <span>{people.join(', ')} and {shares} others shares</span>
        </div>
      </div>
    </div>
  );
};
export default PlaceCard;
