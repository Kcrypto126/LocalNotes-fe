import React from "react";
import { useState } from "react";
import { Icon } from "@iconify/react";
import underline from "~/assets/illustrations/underline.svg"
import one from "~/assets/images/hero-one.png"
import two from "~/assets/images/hero-two.png"
import three from "~/assets/images/hero-three.png"
import four from "~/assets/images/hero-four.png"

function Hero() {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    console.log("Searching for:", searchQuery);
    // Add your search logic here
  };

  const handleKeyPress = (e: any) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };
  return (
    <div className="bg-light relative 2xl:pb-12">
      <div className="flex items-center w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl">
        <div className="w-full md:w-[53%] lg:w-[63%] xl:w-[55%] 2xl:w-[55%] pt-20 lg:pt-32 2xl:pt-[187px] text-black pb-28 lg:pb-40 xl:pb-[290px]">
          <h1 className="text-[40px] lg:text-[56px] xl:text-6xl 2xl:text-7xl font-semibold lg:leading-20 2xl:leading-[90px]">
            <span className="relative">Discover <img src={underline} alt="" className="w-[90px] lg:w-[190px] absolute -bottom-2" /></span> 
            Places <br /> Through People, Not <br className="max-md:hidden"/> Just Reviews
          </h1>
          <p className="mt-6 mb-6 lg:mb-14 text-base xl:text-lg 2xl:text-2xl font-normal lg:w-11/12">
            Build your own local lists, follow like-minded explorers, and get
            personalized picks with SmartPick
          </p>
          <div className="w-full xl:max-w-lg 2xl:max-w-xl">
            {/* Desktop Search Bar */}
            <div className=" hidden md:flex items-center gap-3">
              <div className="flex items-center bg-white rounded-xl shadow-lg px-4 py-3 flex-1">
                <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                <input
                  type="text"
                  placeholder="Explore list"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full text-base text-gray-700 placeholder-gray-400 bg-transparent outline-none font-light"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg text-base font-medium transition-colors duration-200 whitespace-nowrap"
              >
                Search
              </button>
            </div>

            {/* Mobile Search Bar */}
            <div className="md:hidden flex items-center bg-white rounded-lg shadow-lg overflow-hidden pr-4">
              <div className="flex items-center pl-4 py-3 flex-1">
                <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                <input
                  type="text"
                  placeholder="Explore list"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="w-full text-xs text-gray-700 placeholder-gray-400 placeholder:pl-2 bg-transparent outline-none font-light"
                />
              </div>
              <button
                onClick={handleSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-2 rounded-lg text-[9px] font-medium transition-colors duration-200"
              >
                Search
              </button>
            </div>
          </div>
        </div>
            <img src={one} alt="" className="absolute z-10 right-0 top-0 hidden lg:block md:w-1/5 lg:w-[24%] 2xl:w-auto h-auto" />
            <img src={two} alt="" className="absolute z-10 right-[22%] lg:right-[26%] 2xl:right-[27%] top-10 2xl:top-16 hidden lg:block md:w-1/5 lg:w-[16%] xl:w-[19%] 2xl:w-auto h-auto"  />
            <img src={three} alt="" className="absolute z-10 right-3 lg:right-12 2xl:right-24 top-[51%] xl:top-1/2 2xl:top-[54%] hidden lg:block md:w-[19%] lg:w-1/5 h-auto"  />
            <img src={four} alt="" className="absolute z-10 right-[22%] lg:right-[25%] top-[57%] 2xl:right-[27%] lg:top-[45%] xl:top-[46%] 2xl:top-1/2  hidden lg:block md:w-1/4 max-2xl:w-3/4 h-auto"  />
      </div>
    </div>
  );
}

export default Hero;
