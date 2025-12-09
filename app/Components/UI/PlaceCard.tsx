import { Icon } from "@iconify/react";
import React from "react";

interface placeCardProps{
  name: string;
  notes: string;
  share_count: number;
  shares_summary: string;
  primary_image?: string;
  created_at?: string;
  className?:string;
  bgColor?:string;
};

const PlaceCard = ({ bgColor, name, notes,share_count, shares_summary, className }: placeCardProps) => {
  const letter = name.charAt(0)
  return (
    <div className={`flex items-start gap-4 p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors ${className}`}>
      <div className={`w-16 h-16 bg-[#E7F9FA] rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <span className="text-3xl font-bold text-gray-700">{letter}</span>
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-semibold text-gray-900 mb-1">{name}</h4>
        <span
        className='text-sm text-gray-600 mb-2 line-clamp-2'
        dangerouslySetInnerHTML={{__html:notes}}
        >

        </span>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Icon icon="ph:share-fat-fill" className="w-4 h-4" />
          <span>{shares_summary} and {share_count} others shares</span>
        </div>
      </div>
    </div>
  );
};
export default PlaceCard;
