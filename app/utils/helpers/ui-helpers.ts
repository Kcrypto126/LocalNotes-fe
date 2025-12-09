  import { useRef } from "react";
  
  const COLORS = [
    "bg-blue-100 text-blue-700 border-blue-300",
    "bg-green-100 text-green-700 border-green-300",
    "bg-purple-100 text-purple-700 border-purple-300",
    "bg-pink-100 text-pink-700 border-pink-300",
    "bg-yellow-100 text-yellow-700 border-yellow-300",
    "bg-indigo-100 text-indigo-700 border-indigo-300",
    "bg-red-100 text-red-700 border-red-300",
    "bg-orange-100 text-orange-700 border-orange-300",
  ];

  // 🧠 A ref that remembers assigned colors
  
  const getColor = (innerTag: string) => {
      const colorMap = useRef<Record<string, string>>({});
      if (!colorMap.current[innerTag]) {
      const randomColor =
        COLORS[Math.floor(Math.random() * COLORS.length)];
      colorMap.current[innerTag] = randomColor;
    }
    return colorMap.current[innerTag];
  };

  const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  const today = new Date();
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  }
  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
};
export {getColor, formatDate}