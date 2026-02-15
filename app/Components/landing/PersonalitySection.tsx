import React, { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import bg from "~/assets/illustrations/business-beta.svg";
import Iphone from "~/assets/images/Iphone 14 - 1.png";
import WaitlistModal from "./components/WaitlistModal";

function PersonalitySection() {
  const [openWaitlist, setOpenWaitlist] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  return (
    <div className="bg-white relative pb-16 overflow-hidden">
      <div className="w-11/12 lg:w-4/5 mx-auto max-w-screen-2xl py-8 pb-18 lg:pt-18 flex flex-col-reverse gap-y-12 lg:flex-row gap-x-12 max-md:justify-between text-black lg:relative">
        <motion.div 
          className="lg:max-w-143 lg:w-fit"
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
        >
          <h1 className="text-4xl lg:text-5xl lg:w-full 2xl:w-10/12 font-extrabold tracking-normal lg:tracking-tight text-gray-900 leading-tight mb-8">
            Discover Places <br className="md:hidden" /> That Match
            <br className="md:hidden lg:block xl:hidden" />
            <span className=""> Your personality</span>
          </h1>

          <div className="lg:max-w-2xl xl:max-w-3xl font-normal">
            <p className="text-gray-700 text-base xl:text-lg lg:leading-9 mb-4 lg:mb-2 xl:mb-4 xl:w-full 2xl:w-[89%] text-justify">
              Looking for good food and couldn't care less about the vibe? Or
              maybe you want a moody spot with killer ambience, even if the
              food flops. Prefer a scenic hike over one that tests your limits?.{" "}
              <br />
              Search the way you think. Local Notes helps you find places that
              match your taste, mood, and quirks, not just what's trending.
            </p>
          </div>
        </motion.div>
        
        <div 
          ref={ref}
          className="bg-[#E76E04]/10 p-4 relative rounded-4xl w-full max-h-[400px] xl:max-h-[500px] h-120 overflow-clip max-w-136 flex-center"
        >
          <motion.img
            src={Iphone}
            alt="Iphone"
            className="w-11/12 lg:w-4/5 absolute bottom-0"
            initial={{ y: 200, opacity: 0, scale: 0.9 }}
            animate={isInView ? { y: 0, opacity: 1, scale: 1 } : { y: 200, opacity: 0, scale: 0.9 }}
            transition={{
              duration: 0.9,
              ease: "easeOut", // Use string instead of array
              delay: 0.2,
            }}
          />
        </div>
      </div>

      <div className="relative min-h-[189px] bg-[#31A1681F] flex flex-col items-start lg:flex-row lg:items-center justify-between px-8 md:px-16 overflow-hidden w-full lg:w-11/12 mx-auto max-w-screen-2xl max-md:pt-8 pb-6 lg:rounded-4xl">
        <div>
          <h1 className="text-4xl font-bold text-black">
            Join the Business Beta
          </h1>
          <p className="text-gray-900 font-light mt-4 w-4/5">
            Be among the first to access our platform and connect with users who
            discover places based on their personality
          </p>
        </div>
        <img
          src={bg}
          className="absolute w-fit h-full -bottom-44 lg:bottom-0 right-0"
          alt=""
        />
        <motion.button
          className="relative z-10 px-8 py-3 bg-black mt-4 text-white font-semibold rounded-2xl w-full md:w-fit transition-all duration-300 lg:mr-4 lg:-mt-2"
          onClick={() => setOpenWaitlist(true)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Join The Waitlist
        </motion.button>
      </div>
      
      {openWaitlist && (
        <WaitlistModal onClose={() => setOpenWaitlist(false)} />
      )}
    </div>
  );
}

export default PersonalitySection;