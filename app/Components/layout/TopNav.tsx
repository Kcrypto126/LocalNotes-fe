import { NavLink } from "react-router";
import { Icon } from "@iconify/react";
import { PATHS } from "~/router/path";

type Tab = {
  name: string;
  icon: string;
  path: string;
};

const tabs: Tab[] = [
  { name: "Dashboard", icon: "fluent:grid-circles-28-regular", path: `${PATHS.DASHBOARD.INDEX.url}` },
  { name: "Explore", icon: "ph:rocket-launch", path: `${PATHS.DASHBOARD.EXPLORE.url}`},
  { name: "Smart Picks", icon: "ph:sparkle-light", path: `${PATHS.DASHBOARD.SMARTPICKS.url}` },
];

export default function TopNav() {
  return (
    <div className="flex space-x-8 border-b border-gray-200 px-[3%] py-3 bg-white">
      {tabs.map((tab) => (
        <NavLink
          key={tab.name}
          to={tab.path}
          className={({ isActive }) =>
            `flex items-center space-x-2 pb-2 transition-colors ${
              isActive
                ? "text-black font-semibold border-b-2 border-orange-500"
                : "text-gray-500 hover:text-black"
            }`
          }
        >
          <Icon icon={tab.icon} className="w-5 h-5" />
          <span>{tab.name}</span>
        </NavLink>
      ))}
    </div>
  );
}
