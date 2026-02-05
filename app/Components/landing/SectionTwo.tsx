import React from "react";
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
      <div className="w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl py-20 lg:py-16 xl:py-20 2xl:py-36 3xl:py-16 text-black flex flex-col gap-y-12 lg:flex-row items-start justify-between">
        <div className="w-full lg:w-[45%]">
        <SmartPickAnimation />
        </div>
        <div className="lg:max-w-[500px] xl:max-w-[650px] 2xl:max-w-[750px]">
          <h1 className="text-3xl md:text-4xl lg:text-3xl 2xl:text-4xl font-semibold text-gray-900 mb-4 2xl:mb-6 leading-tight">
            <span className="text-primary font-semibold">Smart Pick</span> Gets
            You. And Whoever You're With.
          </h1>

          <p className="text-gray-600 text-base 2xl:text-lg leading-relaxed mb-6 lg:mb-8 mb-12">
            Smart Pick curates lists based on what really matters: your style,
            your past picks, and the people you care about. Whether you're
            planning a solo day out or a date night, it finds places that just
            feel right.
          </p>

          <div className="mb-5 lg:mb-6 2xl:mb-8 max-w-152">
            <h2 className="text-xl font-semibold text-gray-900 mb-1">
              Smart Pick looks at:
            </h2>

            <ul className="space-y-2 list-disc list-outside">
              {smartPickFeatures.map((feature) => (
                <li
                  key={feature.id}
                  className="ml-6 leading-9 lg:leading-7 2xl:leading-11 hover:bg-white transition-colors duration-200 w-full lg:w-9/12"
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
