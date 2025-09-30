import React from "react";
import { Icon } from "@iconify/react";

const Arrows = () => {
  return (
    <div className="flex flex-col items-center mt-16 space-y-2">
      <Icon
        icon="iconoir:nav-arrow-down"
        width="24"
        height="24"
        style={{ color: "#31A168" }}
      />
      <Icon
        icon="iconoir:nav-arrow-down"
        width="24"
        height="24"
        style={{ color: "#31A168", animationDelay: "0.1s" }}
        className="animate-bounce"
      />
      <Icon
        icon="iconoir:nav-arrow-down"
        width="24"
        height="24"
        style={{ color: "#31A168", animationDelay: "0.2s" }}
        className="animate-bounce"
      />
      <Icon
        icon="iconoir:nav-arrow-down"
        width="24"
        height="24"
        style={{ color: "#31A168", animationDelay: "0.3s" }}
        className="animate-bounce"
      />
    </div>
  );
};

export default Arrows;
