// ...existing code...
import React from "react";
import { Icon } from "@iconify/react";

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
    <div className="flex items-center justify-between flex-wrap gap-4">
      {mockIcons.map((item) => (
        <div
          key={item.name}
          className="flex flex-col items-center justify-center gap-2 p-3 bg-white "
        >
          <Icon icon={item.icon} className="w-8 h-8 text-gray-700" />
          <span className="text-sm font-medium text-gray-800">{item.name}</span>
        </div>
      ))}
    </div>
  )}