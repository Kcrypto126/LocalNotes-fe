import React, { useState, useEffect, useRef } from "react";
import IconGrid from "./components/IconFlex";
import ListCardSlider from "./components/ListCardSlider";

function Explore() {
  const [triggerAnimation, setTriggerAnimation] = useState(false);

  const [isAnimating, setIsAnimating] = useState(false);


  return (
    <div
      className="mt-18"
      onMouseEnter={() => {
        if (!isAnimating) {
          setTriggerAnimation(true);
        }
      }}
    >
      <div className="w-11/12 mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mt-4 mb-10">Explore All Categories</h1>
        <IconGrid />
        <ListCardSlider />
      </div>
    </div>
  );
}

export default Explore;