import React, { useState, useRef } from "react";
import { Link } from "react-router";
import ImageGridAnimation from "~/assets/animations/FollowAnimation";
import col from "~/assets/images/Col.png"
import { PATHS } from "~/router/path";

const Follow: React.FC = () => {
    const [active, setActive] = useState(false);
  return (
    <div className="flex max-xl:flex-col-reverse min-h-screen 3xl:min-h-fit 3xl:py-12">
      <div
      className="relative  flex flex-row items-center bg-transparent overflow-hidden pb-10 w-[85%] lg:w-11/12 lg:mx-auto max-w-screen-2xl 3xl:h-full 3xl:py-36 3xl:max-h-[900px]"
        onMouseEnter={() =>
        setTimeout(() => {
          setActive(true);
        }, 700)
      }
      onMouseLeave={() =>
        setTimeout(() => {
          setActive(true);
        }, 700)
      }
    >
      <div className="relative z-10 p-8 lg:p-16 max-w-2xl">
        <h1 className="text-4xl lg:text-[40px] font-semibold text-gray-900 mb-6">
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

        <Link to={PATHS.SIGNUP.url} className="bg-primary hover:bg-orange-600 text-white px-8 py-3 max-md:w-full rounded-lg font-medium transition-colors duration-200">
          Get Started
        </Link>
      </div>
      <div className="w-full z-1 absolute top-2">
        <ImageGridAnimation 
        animationActive={active}
        />
      </div>
    </div>
      <img src={col} alt="" className="xl:hidden"/>
    </div>
  );
};

export default Follow;
