import React from "react";
import bg from "~/assets/images/LocalNotes.png"
import personas from "~/assets/images/personality-bg.png"


function PersonalitySection() {
  return (
    <div className="bg-[#E76E04]/30 relative pb-16 3xl:pb-36 overflow-hidden">
      <div className="w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl py-8 pb-24 lg:pt-28 lg:pb-32 2xl:pb-64 flex flex-col-reverse gap-y-12 lg:flex-row justify-between text-black lg:relative">
        <div className="lg:max-w-4xl 2xl:max-w-5xl lg:w-fit">
          <h1 className="text-5xl font-bold lg:text-6xl xl:text-7xl tracking-tight 2xl:text-[96px] text-gray-900 leading-tight mb-8">
            Find Places <br className="md:hidden"/> That Match
            <br className="md:hidden lg:block xl:hidden"/>
            <span className=""> Your personality</span>
          </h1>

          {/* Description */}
          <div className="lg:max-w-2xl xl:max-w-3xl font-normal">
            <p className="text-gray-700 text-base xl:text-lg leading-relaxed mb-4 lg:mb-2 xl:mb-4 w-[89%]">
              Looking for good food and couldn’t care less about the vibe? Or maybe you want a moody spot with killer ambience , even if the food flops. Prefer a scenic hike over one that tests your limits?. <br />
              Search the way you think. Local Notes helps you find places that match your taste, mood, and quirks, not just what’s trending.
            </p>
          </div>
        </div>
        <div className="relative lg:absolute w-full lg:w-1/2 xl:w-[45%] lg:-right-10 lg:top-24 xl:top-10 z-10">
            <div className="lg:absolute right-[10%] lg:w-9/12 xl:w-11/12 2xl:w-4/5">
              <img src={personas} alt="Personas illustration" className="w-full h-auto"/>
            </div>
        </div>
      </div>
      <img src={bg} alt="" className="absolute bottom-0 w-[95%] mx-auto left-[2.5%] z-0"/>
    </div>
  );
}

export default PersonalitySection;