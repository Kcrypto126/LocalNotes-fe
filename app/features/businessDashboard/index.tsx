import React, { useState } from 'react';
import { Icon } from '@iconify/react';
import StatCard from '~/Components/business-chunks/home-hunk/StatCard';
import PersonalityPieChart from '~/Components/business-chunks/home-hunk/PieChart';

const EngagementDashboard = () => {
  const personalityData = [
    { name: 'Teal', value: 24, fill: '#0d9488' },
    { name: 'Blue', value: 26, fill: '#3b82f6' },
    { name: 'Red', value: 39, fill: '#ef4444' },
    { name: 'Green', value: 11, fill: '#14532d' },
  ];

  return (
      <div className="p-6">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold mb-1">Engagement Overview</h1>
            <p className="text-gray-600 text-sm">
              Check out your dashboard overview to see how your business is performing and stay on top of new activity.
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            <Icon icon="ph:calendar" width={16} height={16} />
            <span>Last 7 Days</span>
          </button>
        </div>

        <div className='flex items-start gap-x-4'>
        <div className='flex-3 flex flex-col'>
        <div className="grid grid-cols-3 gap-4 mb-6">
          <StatCard
            icon={<Icon icon="ph:eye" width={20} height={20} className="text-green-600" />}
            label="Profile Views"
            value={7530}
            trend="up"
            trendValue="+12%"
          />
          <StatCard
            icon={<Icon icon="ph:list" width={20} height={20} className="text-blue-600" />}
            label="List Apperances"
            value={384}
            trend="down"
            trendValue="+2%"
          />
          <StatCard
            icon={<Icon icon="ph:users" width={20} height={20} className="text-cyan-600" />}
            label="Unique Users Reached"
            value={214}
            trend="up"
            trendValue="+12%"
          />
        </div>
        <div className="grid grid-cols-2 gap-6 mb-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-semibold mb-6">List Appearances by Category</h3>
            <div className="space-y-4">
              {[
                { label: 'Restaurants', value: 80, color: 'bg-amber-900' },
                { label: 'Coffee Shops', value: 65, color: 'bg-orange-500' },
                { label: 'Brunch', value: 35, color: 'bg-orange-200' },
                { label: 'Dessert', value: 15, color: 'bg-orange-500' }
              ].map((item) => (
                <div key={item.label}>
                  <div className="grid grid-cols-[1fr_3fr] items-center">
                  <div className="flex justify-between mb-1 text-sm">
                    <span className="text-gray-700 text-nowrap">{item.label}</span>
                  </div>
                  <div className="w-full rounded-full h-3">
                    <div
                      className={`${item.color} h-3 rounded-full`}
                      style={{ width: `${item.value}%` }}
                    ></div>
                  </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-4 w-9/12 ml-auto">
              <span>0%</span>
              <span>50%</span>
              <span>100%</span>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-semibold mb-4">Curated List Performance</h3>
            <div className="overflow-hidden">
              <table className="w-full text-sm">
                <thead className="bg-orange-100">
                  <tr>
                    <th className="text-left py-2 px-3 font-medium">Campaign Name</th>
                    <th className="text-left py-2 px-3 font-medium">Impress</th>
                    <th className="text-left py-2 px-3 font-medium">Opens</th>
                    <th className="text-left py-2 px-3 font-medium">Engagement</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <tr key={i} className="border-b border-gray-100">
                      <td className="py-2 px-3">Weekend Special</td>
                      <td className="py-2 px-3">832</td>
                      <td className="py-2 px-3">256</td>
                      <td className="py-2 px-3">67%</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <div className="flex items-center gap-2 mb-6">
              <h3 className="font-semibold">Users Personality Types</h3>
              <Icon icon="ph:info" width={16} height={16} className="text-gray-400" />
            </div>
            <div className="flex items-center gap-8 py-2 min-h-fit">
              <PersonalityPieChart data={personalityData} height={256} />
              <div className="space-y-3 flex-1">
                {personalityData.map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: item.fill }}
                      ></div>
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    <span className="text-sm font-medium">{item.value}%</span>
                  </div>
                ))}
                <div className="pt-4 mt-4 border-t border-gray-100">
                  <p className="text-sm text-gray-600">Majority of your users love your aesthetics</p>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <h3 className="font-semibold mb-4">Public List Featuring Your Business</h3>
            <table className="w-full text-sm">
              <thead className="bg-orange-100">
                <tr>
                  <th className="text-left py-2 px-3 font-medium">List</th>
                  <th className="text-left py-2 px-3 font-medium">Followers</th>
                  <th className="text-left py-2 px-3 font-medium">Author</th>
                </tr>
              </thead>
              <tbody className="text-gray-600">
                {[1, 2, 3, 4, 5].map((i) => (
                  <tr key={i} className="border-b border-gray-100">
                    <td className="py-2 px-3">Best Cozy Cafe</td>
                    <td className="py-2 px-3">832</td>
                    <td className="py-2 px-3 flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                      <span>Tom.S</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        </div>
        <div className="flex-1 flex flex-col h-full gap-y-4">
          <div className="bg-white rounded-lg p-5 border border-gray-200 min-h-[360px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon icon="ph:map-pin" width={16} height={16} className="text-gray-600" />
                <span className="text-gray-600 text-sm">Nearby Users</span>
              </div>
              <span className="text-xs text-gray-500">5 miles</span>
            </div>
            <div className="h-32 bg-linear-to-br from-blue-50 to-gray-100 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 bg-white rounded-full mx-auto mb-2 shadow-sm"></div>
                <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 shadow-sm"></div>
                <div className="w-8 h-8 bg-white rounded-full mx-auto shadow-sm"></div>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200 min-h-full">
            <h3 className="font-semibold mb-4">Recent Activities</h3>
            <div className="flex flex-col items-center justify-center h-48 text-center">
              <div className="w-20 h-20 bg-gray-100 rounded-lg mb-4 flex items-center justify-center">
                <div className="w-12 h-12 border-4 border-gray-200 rounded-lg"></div>
              </div>
              <p className="text-sm text-gray-500 px-4">
                No recent interactions yet. When users view, save, or reach out to your business, it'll show up here.
              </p>
            </div>
          </div>
        </div>
        </div>
      </div>
  );
};

export default EngagementDashboard;