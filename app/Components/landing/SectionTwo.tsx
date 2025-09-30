import React from "react";
import one from "~/assets/animations/smartpick.mp4"
import SmartPickAnimation from "~/assets/animations/SmartPickAnimation"

interface SmartPickFeature {
  id: number;
  text: string;
}

const smartPickFeatures: SmartPickFeature[] = [
  {
    id: 1,
    text: "Your personality — through a few quick prompts or your interactions",
  },
  {
    id: 2,
    text: "Your previous lists — places you've created, saved, or explored",
  },
  {
    id: 3,
    text: "Your connections — people you follow, or profiles you've shared with Smart Pick",
  },
  {
    id: 4,
    text: "Yes—you can even share a friend's or date's profile and Smart Pick will build lists based on their vibe too.",
  },
];

function SectionTwo() {
  return (
    <div className="bg-lighter">
      <div className="w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl py-20 lg:py-36 text-black flex flex-col lg:flex-row items-start justify-between">
        <div className="w-full lg:w-[45%]">
        {/* <video src={one} autoPlay={true}></video> */}
        <SmartPickAnimation />
        </div>
        <div className="max-w-[750px]">
          {/* Main Heading */}
          <h1 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 leading-tight">
            <span className="text-primary font-semibold">Smart Pick</span> Gets
            You. And Whoever You're With.
          </h1>

          {/* Description */}
          <p className="text-gray-600 text-lg leading-relaxed mb-12">
            Smart Pick curates lists based on what really matters: your style,
            your past picks, and the people you care about. Whether you're
            planning a solo day out or a date night, it finds places that just
            feel right.
          </p>

          {/* Smart Pick Features */}
          <div className="mb-8 max-w-[38rem]">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              Smart Pick looks at:
            </h2>

            <ul className="space-y-2 list-disc list-outside">
              {smartPickFeatures.map((feature) => (
                <li
                  key={feature.id}
                  className="ml-6 leading-11 hover:bg-white transition-colors duration-200 w-9/12"
                >
                    {feature.text}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      
    </div>
  );
}

export default SectionTwo;
