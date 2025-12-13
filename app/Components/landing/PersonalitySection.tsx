import React from "react";
import userOne from "~/assets/images/user-persona.png"
import two from "~/assets/images/user-persona-two.png"
import three from "~/assets/images/user-persona-three.png"
import four from "~/assets/images/user-persona-four.png"
import five from "~/assets/images/user-persona-five.png"
import six from "~/assets/images/user-persona-six.png"
import seven from "~/assets/images/user-persona-seven.png"
import eight from "~/assets/images/perona-eight.png"
import cutlery from "~/assets/icons/ForkKnife.svg"
import musicnote from "~/assets/icons/MusicNote.svg"
import simple from "~/assets/icons/MusicNoteSimple.svg"
import musicnotes from "~/assets/icons/MusicNotes.svg"
import wine from "~/assets/icons/Wine.svg"
import bg from "~/assets/images/LocalNotes.png"
import personas from "~/assets/images/personality-bg.png"


function PersonalitySection() {
  return (
    <div className="bg-[#E76E04]/30 relative pb-16 overflow-hidden">
      <div className="w-[85%] lg:w-11/12 mx-auto max-w-screen-2xl py-8 pb-24 lg:pt-28 lg:pb-64 flex flex-col-reverse gap-y-12 lg:flex-row justify-between text-black lg:relative">
        <div className="max-w-5xl  lg:w-fit">
          {/* Main Heading */}
          <h1 className="text-5xl font-bold lg:text-6xl xl:text-7xl tracking-tight 2xl:text-[96px] text-gray-900 leading-tight mb-8">
            Find Places <br className="md:hidden"/> That Match
            <br className="md:hidden"/>
            <span className="">Your personality</span>
          </h1>

          {/* Description */}
          <div className="max-w-3xl font-normal">
            <p className="text-gray-700 text-lg leading-relaxed mb-4 w-[89%]">
              Looking for good food and couldn’t care less about the vibe? Or maybe you want a moody spot with killer ambience , even if the food flops. Prefer a scenic hike over one that tests your limits?. <br />
              Search the way you think. Local Notes helps you find places that match your taste, mood, and quirks, not just what’s trending.
            </p>
          </div>
        </div>
        <div className="relative lg:absolute w-full lg:w-1/2 xl:w-[45%] lg:-right-10 lg:top-10 z-10">
            <div className="lg:absolute right-[10%] lg:w-4/5 ">
              <img src={personas} alt="Personas illustration" className="w-full h-auto"/>
            </div>
        </div>
      </div>
      <img src={bg} alt="" className="absolute bottom-0 w-[95%] mx-auto left-[2.5%] z-0"/>
    </div>
  );
}

export default PersonalitySection;