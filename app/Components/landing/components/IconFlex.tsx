// ...existing code...
import React from "react";
import { Icon } from "@iconify/react";
import Marquee from "react-fast-marquee";

interface IconItem {
  icon: string;
  name: string;
}

const mockIcons: IconItem[] = [
  { icon: "ph:fork-knife-fill", name: "Food" },
  { icon: "ph:music-note-fill", name: "Entertainment" },
  { icon: "ph:barbell-fill", name: "Health & Fitness" },
  { icon: "ph:person-fill", name: "Tourist Attractions" },
  { icon: "ph:buildings-fill", name: "Hotels" },
  { icon: "ph:shopping-bag-fill", name: "Shopping" },
  { icon: "ph:basketball-fill", name: "Sports" },
  { icon: "ph:wine-fill", name: "Nightlife" },
  { icon: "ph:ticket-fill", name: "Events" },
  { icon: "ph:palette-fill", name: "Arts & Culture" },
];

export default function IconGrid() {
  return (
    <Marquee
      gradient={true}
      speed={60}
      pauseOnHover={true}
      autoFill={true}
      className=""
    >
      {mockIcons.map((item, index) => (
        <div
          key={`${item.name}-${index}`}
          className="flex flex-col items-center justify-center gap-2 p-3 bg-white rounded-lg hover:shadow-md transition-shadow cursor-pointer mx-2 min-w-[100px]"
        >
          <Icon icon={item.icon} className="w-8 h-8 text-gray-700" />
          <span className="text-sm font-medium text-gray-800 text-center">{item.name}</span>
        </div>
      ))}
    </Marquee>
  )}