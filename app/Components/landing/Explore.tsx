import React, { useState } from "react";
import { Icon } from "@iconify/react";
import { motion } from "framer-motion";
import Right from "~/assets/icons/icon Right.svg";
import bg from "~/assets/illustrations/bg-illustration.svg";
import ContentList from "./ContentList";

function Explore() {
  const [triggerAnimation, setTriggerAnimation] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBy, setSearchBy] = useState("All");

  // Track animation state
  const [isAnimating, setIsAnimating] = useState(false);

  const contentItems = [
    {
      id: 1,
      icon: "ph:fork-knife-fill",
      iconColor: "text-[#232D64]",
      iconBg: "bg-[#ECEEF8]",
      title: "List of good cafes in Paris",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
    {
      id: 2,
      icon: "ph-synagogue-fill",
      iconColor: "text-[#025D86]",
      iconBg: "bg-[#E6F6FE]",
      title: "Famous tourist attractions",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
    {
      id: 3,
      icon: "mdi:filmstrip",
      iconColor: "text-[#642BB2]",
      iconBg: "bg-[#F4ECFF]",
      title: "List of cinemas",
      timeAgo: "4 hours ago",
      description:
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quis lobortis nisl cursus dum sit nulla accumsan sodales ornare. At urna viverra non suspendisse neque, Quis lobortis nisl cursus dum sit nulla accum",
    },
  ];

  // Container animation with stagger
  const containerVariants = {
    hidden: { opacity: 1 }, // always visible container
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.5 }, // delay between cards
    },
  };

  // Each card’s animation
  const cardVariants = {
    hidden: { opacity: 0, y: 0 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1.5, ease: "easeOut" as const },
    },
  };

  return (
    <div
      className="min-h-[70vh] bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${bg})` }}
      onMouseEnter={() => {
        if (!isAnimating) {
          setTriggerAnimation(true);
        }
      }}
      // onMouseLeave={() => {
      //   setTriggerAnimation(false); // reset when leaving
      // }}
    >
      <div className="w-11/12 mx-auto">
        <div className="px-4 pt-16 pb-36">
          <div className="w-11/12 mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
                Start Exploring Now
              </h1>
              <p className="text-gray-800 text-lg md:text-xl max-w-4xl mx-auto leading-relaxed">
                Dive into popular categories and uncover spots your city's
                hiding. The best picks are just a scroll away
              </p>
            </div>

            {/* Searchbar */}
            <div className="bg-white hidden md:flex rounded-2xl shadow-lg p-2 mb-12 items-center mx-auto">
              <div className="flex items-center flex-1 px-4">
                <Icon
                  icon="material-symbols:search"
                  className="w-5 h-5 text-gray-400 mr-3"
                />
                <input
                  type="text"
                  placeholder="Search for lists, users, businesses ..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 py-3 text-gray-700 placeholder-gray-400 bg-transparent outline-none"
                />
              </div>

              <div className="flex items-center border-l border-gray-200 px-4">
                <select
                  value={searchBy}
                  onChange={(e) => setSearchBy(e.target.value)}
                  className="py-3 px-2 text-gray-700 bg-transparent outline-none cursor-pointer"
                >
                  <option value="All">Search By</option>
                  <option value="Lists">Lists</option>
                  <option value="Users">Users</option>
                  <option value="Businesses">Businesses</option>
                </select>
              </div>
              <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-xl transition-colors duration-200 flex items-center gap-2 ml-2">
                <span>Search</span>
                <Icon icon="material-symbols:search" className="w-4 h-4" />
              </button>
            </div>
            <div className="md:hidden flex items-center bg-white rounded-lg shadow-lg overflow-hidden pr-4 mb-12">
              <div className="flex items-center pl-4 py-3 flex-1">
                <Icon icon="ion:search-outline" width="20.44" height="20.44" />
                <input
                  type="text"
                  placeholder="Explore list"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  // onKeyPress={handleKeyPress}
                  className="w-full text-xs text-gray-700 placeholder-gray-400 placeholder:pl-2 bg-transparent outline-none font-light"
                />
              </div>
              <button
                // onClick={handleSearch}
                className="bg-orange-500 hover:bg-orange-600 text-white px-7 py-2 rounded-lg text-[9px] font-medium transition-colors duration-200"
              >
                Search
              </button>
            </div>
            {/* Cards */}
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              variants={containerVariants}
              initial="hidden"
              animate={triggerAnimation ? "visible" : "hidden"}
              onAnimationStart={() => setIsAnimating(true)}
              onAnimationComplete={() => setIsAnimating(false)}
            >
              {contentItems.map((item) => (
                <motion.div
                  key={item.id}
                  className="bg-white rounded-2xl p-3 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer max-h-[210px] lg:max-h-[183px]"
                  variants={cardVariants}
                >
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div
                        className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center`}
                      >
                        <Icon
                          icon={item.icon}
                          className={`w-6 h-6 ${item.iconColor} ${
                            item.icon === "mdi:filmstrip" ? "rotate-90" : ""
                          }`}
                        />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                          {item.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-2 mt-1">
                          <Icon
                            icon="ph:globe-hemisphere-west-fill"
                            width="16"
                            height="16"
                            style={{ color: "rgba(0, 0, 0, 0.56)" }}
                          />
                          <span className="text-gray-500 text-sm">
                            {item.timeAgo}
                          </span>
                        </div>
                      </div>
                    </div>
                    <img src={Right} alt="" />
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 leading-[18px] text-sm">
                    {item.description}
                    <span className="text-blue-300 hover:text-orange-600 font-medium text-sm transition-colors duration-200 pl-1">
                      See more...
                    </span>
                  </p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Explore;
