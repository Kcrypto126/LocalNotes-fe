import React, { type ReactNode } from "react";
import { Icon } from "@iconify/react";

interface statsCardProps{
    icon:ReactNode;
    label:string;
    value:number;
    trend:string;
    trendValue:string;
}

const StatCard = ({ icon, label, value, trend, trendValue }:statsCardProps) => {
  const isPositive = trend === 'up';
  
  return (
    <div className="bg-white rounded-lg p-5 border border-gray-200">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            label === 'Profile Views' ? 'bg-green-100' :
            label === 'List Apperances' ? 'bg-blue-100' :
            'bg-cyan-100'
          }`}>
            {icon}
          </div>
          <span className="text-gray-600 text-sm">{label}</span>
        </div>
      </div>
      <div className="flex items-end justify-between">
        <div className="text-3xl font-bold">{value.toLocaleString()}</div>
        <div className={`flex items-center gap-1 text-xs ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          <Icon 
            icon={isPositive ? "ph:trend-up" : "ph:trend-down"} 
            width={14} 
            height={14} 
          />
          <span>{trendValue} {isPositive ? 'up' : 'down'} from past week</span>
        </div>
      </div>
    </div>
  );
};

export default StatCard