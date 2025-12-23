import React from 'react';
import { Icon } from '@iconify/react';
import { NavLink, Outlet, useNavigate } from 'react-router';

const BusinessDashboardLayout = () => {
  const navigate = useNavigate();

  const navItems = [
    {
      id: 'overview',
      label: 'Overview',
      icon: 'ph:chart-line-up',
      path: '/business/dashboard/overview'
    },
    {
      id: 'notes',
      label: 'Notes',
      icon: 'ph:note',
      path: '/business/dashboard/notes'
    },
    {
      id: 'advertisements',
      label: 'Advertisements',
      icon: 'ph:trend-up',
      path: '/business/dashboard/advertisements'
    },
    {
      id: 'settings',
      label: 'Settings',
      icon: 'ph:gear',
      path: '/business/dashboard/settings'
    }
  ];

  const handleLogout = () => {
    // Add your logout logic here
    console.log('Logging out...');
    // Example: clear auth token, redirect to login, etc.
    // localStorage.removeItem('token');
    // navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gray-50 flex">
      <div className="w-48 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-900 rounded-lg flex items-center justify-center">
              <div className="w-4 h-4 bg-white rounded"></div>
            </div>
            <span className="font-bold text-lg">Logoipsum</span>
          </div>
        </div>
        
        <nav className="flex-1 p-3">
          {navItems.map((item) => (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) => 
                `w-full flex items-center gap-3 px-3 py-2.5 rounded-lg mb-2 transition-all duration-200 ${
                  isActive 
                    ? 'bg-orange-500 text-white shadow-sm' 
                    : 'text-gray-700 hover:bg-gray-100'
                }`
              }
              end={item.id === 'overview'} // Use exact match for overview
            >
              {({ isActive }) => (
                <>
                  <Icon 
                    icon={item.icon} 
                    width={18} 
                    height={18} 
                    className={isActive ? 'text-white' : 'text-gray-600'}
                  />
                  <span className="font-medium">{item.label}</span>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        
        <div className="p-4 border-t border-gray-200 text-sm text-gray-600">
          <button 
            onClick={handleLogout}
            className="hover:text-gray-900 transition-colors"
          >
            Log Out
          </button>
          <span className="mx-2">|</span>
          <button className="hover:text-gray-900 transition-colors">
            Help ?
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4 flex-1 max-w-xl">
            <div className="relative flex-1">
              <Icon 
                icon="ph:magnifying-glass" 
                width={18} 
                height={18} 
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
              <input
                type="text"
                placeholder="Search here"
                className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-300 transition"
              />
              <Icon 
                icon="ph:microphone" 
                width={18} 
                height={18} 
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <NavLink
              to="/dashboard/settings"
              className={({ isActive }) => 
                `p-2 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-orange-100 text-orange-600' 
                    : 'hover:bg-gray-100 text-gray-600'
                }`
              }
              title="Settings"
            >
              <Icon icon="ph:gear" width={20} height={20} />
            </NavLink>
            
            <button 
              className="p-2 hover:bg-gray-100 rounded-lg text-gray-600 hover:text-gray-900 transition relative"
              title="Notifications"
            >
              <Icon icon="ph:bell" width={20} height={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            
            <div className="flex items-center gap-2 cursor-pointer group">
              <div className="w-9 h-9 bg-orange-500 rounded-full flex items-center justify-center text-white font-medium group-hover:bg-orange-600 transition">
                K
              </div>
              <div className="flex flex-col">
                <span className="font-medium">Kaytlyn</span>
                <span className="text-xs text-gray-500">Admin</span>
              </div>
              <Icon 
                icon="ph:caret-down" 
                width={16} 
                height={16} 
                className="text-gray-400 group-hover:text-gray-600 transition"
              />
            </div>
          </div>
        </header>
        
        {/* Page Content - Using Outlet */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default BusinessDashboardLayout;