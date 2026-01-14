import React from 'react';
import { Icon } from '@iconify/react';

export interface EngagementCardProps {
  name: string;
  key?:string;
  description: string;
  followers: number;
  bgColor?: string;
}

const EngagementCard: React.FC<EngagementCardProps> = ({
  name,
  key,
  description,
  followers,
  bgColor = '#e0e0e0',
}) => {
  const initial = name.charAt(0).toUpperCase();

  return (
    <div className="bg-white p-2 rounded-lg border border-gray-50 flex items-start space-x-4 max-w-md">
      <div className="shrink-0">
        <div
          className="rounded-2xl flex justify-center items-center initial"
          style={{
            width:"72px",
            height:"72px",
            backgroundColor: bgColor,
            color: '#1e3a8a',
            fontSize: '1.8rem',
            fontWeight: 'bolder',
          }}
        >
          {initial}
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center space-x-2 mb-1">
          <h5 className="text-lg lg:text-2xl font-bold text-gray-900 mb-0">
            {name}
          </h5>
          <div className="w-3 lg:w-6 h-3 lg:h-6 bg-blue-500 rounded-full flex items-center justify-center shrink-0">
            <span className="text-white text-sm font-bold">✓</span>
          </div>
        </div>
        <p className="text-gray-600 text-sm lg:text-base mb-1 leading-relaxed">
          {description}
        </p>
        <div className="flex items-center text-gray-700 text-base">
          <Icon icon="ph:user-plus-fill" className="w-3 lg:w-5 h-3 lg:h-5 mr-2" />
          {followers}
        </div>
      </div>
    </div>
  );
};

export default EngagementCard;