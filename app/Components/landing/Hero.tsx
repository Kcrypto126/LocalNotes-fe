// ...existing code...
import React from "react";
import { useState, useEffect, useCallback, useRef } from "react";
import { Icon } from "@iconify/react";
import useSearch from "../chunks/explore-chunk/search-chunk/useSearch";
import underline from "~/assets/illustrations/underline.svg";
import one from "~/assets/images/hero-one.png";
import two from "~/assets/images/US-hero.jpg";
import three from "~/assets/images/surfing-herojpg.jpg";
import four from "~/assets/images/restaurant-hero.jpg";
import five from "~/assets/images/cofee-hero.jpg";
import six from "~/assets/images/venice-hero.jpg";
import oneSmall from "~/assets/images/user-one.png";
import twoSmall from "~/assets/images/user-two.png";
import threeSmall from "~/assets/images/user-three.png";
import UiButton from "../UI/UiButton";
import bg from "~/assets/illustrations/checker-hero.png"
import WaitlistModal from "./components/WaitlistModal";
import { useNavigate } from "react-router";

export default function Hero() {
  const navigate = useNavigate();
  const [imagesLoaded, setImagesLoaded] = useState({
    main: false,
    two: false,
    five: false,
    oneSix: false,
  });
  const [openWaitlist, setOpenWaitlist] = useState(false);
  useEffect(() => {
    // Trigger main images (3 & 4 + about) immediately
    setImagesLoaded((prev) => ({ ...prev, main: true }));

    const base = 1500;
    const tTwo = setTimeout(() => setImagesLoaded((p) => ({ ...p, two: true })), base + 200);   // ~1700ms
    const tFive = setTimeout(() => setImagesLoaded((p) => ({ ...p, five: true })), base + 1400); // ~2900ms
    const tOneSix = setTimeout(() => setImagesLoaded((p) => ({ ...p, oneSix: true })), base + 1600); // ~3150ms

    return () => {
      clearTimeout(tTwo);
      clearTimeout(tFive);
      clearTimeout(tOneSix);
    };
  }, []);

  return (
    <div>
      <div className="bg-light relative">
        {/* <img src={bg} alt="" className="absolute inset-0 w-full h-full object-cover -z-14" /> */}
        <style>{`
                   @keyframes fade-staged-A {
            0%   { opacity: 0; transform: translateX(24px); }
            50%  { opacity: 0.35; transform: translateX(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes fade-staged-B {
            0%   { opacity: 0; transform: translateX(-28px); }
            40%  { opacity: 0.45; transform: translateX(-12px); }
            100% { opacity: 1; transform: translateX(0); }
          }
          @keyframes fade-staged-C {
            0%   { opacity: 0; transform: translateY(-36px); }
            60%  { opacity: 0.6; transform: translateY(-14px); }
            100% { opacity: 1; transform: translateY(0); }
          }
        `}</style>
        <div className="flex items-center w-11/12 max-xl:gap-6 mx-auto max-w-screen-2xl relative z-10 max-md:py-8 lg: pb-36 xl:pb-48 xl:pt-12">
          <div className="w-full md:w-[53%] lg:w-[63%] xl:w-[50%] 2xl:w-[55%] text-black ">
            <h1 className="text-[40px] lg:text-[56px] xl:text-6xl 2xl:text-7xl font-semibold lg:leading-20 2xl:leading-[90px]">
              <span className="relative">
                Discover{" "}
                <img
                  src={underline}
                  alt=""
                  className="w-[90px] lg:w-[190px] absolute -bottom-2"
                />
              </span>
              Through <br /> Alignment, Not Just{" "}
              <br className="max-md:hidden" /> Reviews
            </h1>
            <p className="mt-6 mb-6 lg:mb-14 text-base xl:text-lg 2xl:text-2xl font-normal lg:w-10/12 3xl:w-4/5">
              Get recommendations from people who share your taste, values, and
              way of living, not anonymous ratings.
            </p>
            <div className="w-full xl:max-w-lg 2xl:max-w-xl">
              <div className="flex items-center gap-x-4">
                <UiButton className="bg-primary text-white text-base w-1/2 text-nowrap max-w-[173px] lg:text-xl rounded-xl text-center px-5 lg:px-10 py-3" to="/sign-in" >
                  Create a list
                </UiButton>
                <UiButton
                onClick={() => setOpenWaitlist(true)}
                  className="text-white bg-black flex-center text-base w-1/2 lg:text-xl text-nowrap rounded-xl px-3 lg:px-10 py-3"
                  backIcon={<Icon icon="mdi:arrow-right" className="" type="button"  />}
                >
                  Join The Waitlist
                </UiButton>
              </div>
              {/* about block: animate with the same stagger as images 3 & 4 */}
              <div
                className={`flex items-center mt-6 lg:mt-12 gap-x-2 about transform transition-transform duration-1100ms ease-out 
                  ${
                  imagesLoaded.main ? "opacity-100 " : "opacity-0"
                }`
              }
                // style={{ transitionDelay: imagesLoaded.main ? "400ms" : "0ms" }}
                style={
                    imagesLoaded.main
                      ? { animation: "fade-staged-C 1.6s ease-out", animationDelay: "0ms" }
                      : undefined
                  }
              >
                <div className="flex -space-x-2">
                  <img
                    src={oneSmall}
                    alt="User"
                    className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border-2 border-white"
                  />
                  <img
                    src={twoSmall}
                    alt="User"
                    className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border-2 border-white"
                  />
                  <img
                    src={threeSmall}
                    alt="User"
                    className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border-2 border-white"
                  />
                  <img
                    src={threeSmall}
                    alt="User"
                    className="w-8 h-8 lg:w-12 lg:h-12 rounded-full border-2 border-white"
                  />
                </div>
                <div className="text-xs md:text-sm">
                  <span className="inline-flex items-center gap-x-1.5"><span className="font-semibold">5.0</span> <Icon icon="solar:star-bold" width="18" height="18"  style={{color: '#FFAE00'}} /> doesn't mean <span>you'll love it.</span></span>
                  <div className="flex items-center gap-1  text-black">
                    <span>Explore through people who get you</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

           <div className="hidden md:grid grid-cols-2 gap-3 md:w-[43%] lg:w-[60%] xl:w-[50%] 2xl:w-[45%] md:pt-16 max-w-[700px] md:max-h-140 lg:max-h-[700px]">
            <div className="col-one flex flex-col space-y-3 w-full">
                <div className="flex h-[28%] gap-x-3">
                  <div
                    className={`h-full w-[35%] mt-4 rounded-4xl overflow-clip transition-opacity duration-[2600ms] ease-out ${imagesLoaded.main ? "opacity-100" : "opacity-0"}`}
                    style={{ transitionDelay: imagesLoaded.main ? "400ms" : "0ms" }}
                  >
                    <img
                      src={three}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div
                    className={`h-full w-full mt-4 rounded-4xl overflow-clip transition-opacity duration-[2800ms] ease-out ${imagesLoaded.main ? "opacity-100" : "opacity-0"}`}
                    style={{ transitionDelay: imagesLoaded.main ? "450ms" : "0ms" }}
                  >
                    <img
                      src={four}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>

                  <div
                    className={`h-[26%] mt-3 rounded-4xl overflow-clip transform transition-opacity transition-transform duration-[2600ms] ease-out ${imagesLoaded.two ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
                    style={{ transitionDelay: imagesLoaded.two ? "0ms" : "0ms" }}
                  >
                    <img
                      src={two}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </div>

                  <div
                    className={`h-[9%] mt-3 rounded-4xl overflow-clip transform transition-opacity transition-transform duration-[2400ms] ease-out ${imagesLoaded.five ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                    style={{ transitionDelay: imagesLoaded.five ? "0ms" : "0ms" }}
                  >
                    <img
                      src={five}
                      alt=""
                      className="h-full w-full object-cover object-[45%_100%]"
                    />
                  </div>
            </div>

            <div className="col-two flex flex-col mt-4">
                <div
                  className={`h-[35%] rounded-4xl overflow-clip ${imagesLoaded.oneSix ? "" : "opacity-0 "}`}
                  style={
                    imagesLoaded.oneSix
                      ? { animation: "fade-staged-A 1.6s ease-out", animationDelay: "0ms" }
                      : undefined
                  }
                >
                  <img
                    src={one}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
                <div
                  className={`h-[30%] mt-4 rounded-4xl overflow-clip ${imagesLoaded.oneSix ? "" : "opacity-0"}`}
                  style={
                    imagesLoaded.oneSix
                      ? { animation: "fade-staged-B 1.6s ease-out", animationDelay: "60ms" }
                      : undefined
                  }
                >
                  <img
                    src={six}
                    alt=""
                    className="h-full w-full object-cover"
                  />
                </div>
            </div>
          </div>
        </div>
      </div>
      { openWaitlist === true && (
        <WaitlistModal onClose={()=> setOpenWaitlist(false)} />
      )   
      }
    </div>
  )}