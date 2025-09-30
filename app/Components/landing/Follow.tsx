import React, { useState, useRef } from "react";
import ImageGridAnimation from "~/assets/animations/FollowAnimation";
import col from "~/assets/images/Col.png"

const Follow: React.FC = () => {
  const [hasMouseEntered, setHasMouseEntered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(false)

//   const handleMouseEnter = () => {
//     setHasMouseEntered(true);
//     if (videoRef.current) {
//       videoRef.current.currentTime = 0;
//       videoRef.current.play();
//     }
//   };

//   const handleMouseLeave = () => {
//     setHasMouseEntered(false);
//     if (videoRef.current) {
//       videoRef.current.pause();
//     }
//   };

//   const handleVideoEnded = () => {
//     if (videoRef.current) {
//       videoRef.current.pause();
//     }
//   };

  return (
    <div className="flex max-md:flex-col-reverse min-h-screen">
      <div
      className="relative  flex flex-row items-center bg-transparent overflow-hidden pb-10 w-[85%] lg:w-11/12 lg:mx-auto max-w-screen-2xl"
    >
      <div className="relative z-10 p-8 lg:p-16 max-w-2xl">
        <h1 className="text-4xl lg:text-5xl font-light text-gray-900 mb-6">
          Follow People. <span className="text-orange-500">Find Places.</span>
        </h1>

        <p className="text-gray-600 text-lg mb-4 leading-relaxed">
          Explore lists curated by people who think like you, feel like you, and
          live like you.
        </p>

        <p className="text-gray-600 text-lg mb-8 leading-relaxed">
          It's more than a search - it's a personality match for your next
          hangout.
        </p>

        <button className="bg-primary hover:bg-orange-600 text-white px-8 py-3 max-md:w-full rounded-lg font-medium transition-colors duration-200">
          Get Started
        </button>
      </div>

      
      {/* <div className="hidden lg:block absolute -top-24 right-0 w-11/12 mx-auto aspect-[3/2]">
        {" "}
        <video
          ref={videoRef}
          className="w-full h-full object-contain"
          muted
          playsInline
          onEnded={handleVideoEnded}
        >
          <source src={places} type="video/mp4" />
        </video>
      </div> */}
      <div className="w-full z-[1] absolute top-2">
        <ImageGridAnimation />
      </div>
    </div>
      <img src={col} alt="" className="lg:hidden"/>
    </div>
  );
};

export default Follow;
