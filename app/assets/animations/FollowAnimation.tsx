import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import img1 from "~/assets/images/picture-one.png";
import img2 from "~/assets/images/picture-two.png";
import img3 from "~/assets/images/picture-three.png";
import img4 from "~/assets/images/picture-four.png";
import img5 from "~/assets/images/picture-five.png";
import img6 from "~/assets/images/picture-six.png";
import img7 from "~/assets/images/picture-seven.png";
import img8 from "~/assets/images/picture-eight.png";
import img9 from "~/assets/images/picture-nine.png";
import img10 from "~/assets/images/picture-ten.png";
import mouse from "~/assets/icons/follow-mouse.svg";
import activeMouse from "~/assets/icons/follow-mouse-active.svg";
import Feed from "~/assets/images/Feed.png";
import "./animation.css";

interface animationProps{
  animationActive:boolean
}

const ImageGridAnimation: React.FC<animationProps> = (animationActive: animationProps) => {
  const [active, setActive] = useState(false);
  const containerRef = useRef(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const iconRef = useRef(null);
  const g1Ref = useRef(null);
  const feedRef = useRef(null);
  const [isMouseActive, setIsMouseActive] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (timelineRef.current) {
        timelineRef.current.kill();
      }

      if (animationActive) {
        // Create timeline for activation
        const tl = gsap.timeline();
        timelineRef.current = tl;

        // Step 1: Set initial states for hidden elements
        gsap.set([".g-8", ".g-9", ".g-10"], {
          opacity: 0,
          scale: 0.6,
        });

        // Set specific starting positions
        gsap.set(".g-9", {
          x: 60, // from bottom-right
          y: 40,
        });

        gsap.set(".g-10", {
          x: -20, // from top-left
          y: -60,
        });

        gsap.set(".g-8", {
          x: 60, // from right
          y: 30,
        });

        // Step 2: Animate all existing elements to new positions
        tl.to(
          ".g-1",
          {
            duration: 1.0,
            marginTop: "40%",
            justifySelf: "end",
            ease: "power2.inOut",
          },
          0
        )
          .to(
            ".g-2",
            {
              duration: 1.0,
              alignSelf: "center",
              marginTop: "30%",
              ease: "power2.inOut",
            },
            0
          )
          .to(
            ".g-3",
            {
              duration: 1.0,
              alignSelf: "end",
              marginTop: "260%",
              ease: "power2.inOut",
            },
            0
          )
          .to(
            ".g-4",
            {
              duration: 1.0,
              alignSelf: "start",
              marginTop: "5%",
              justifySelf: "start",
              marginLeft: "-20%",
              ease: "power2.inOut",
            },
            0
          )
          .to(
            ".g-5",
            {
              duration: 1.0,
              alignSelf: "center",
              marginTop: "-30%",
              justifySelf: "start",
              marginLeft: "-20%",
              ease: "power2.inOut",
            },
            0
          )
          .to(
            ".g-6",
            {
              duration: 1.0,
              alignSelf: "center",
              marginTop: "-80%",
              justifySelf: "start",
              marginLeft: "-25%",
              ease: "power2.inOut",
            },
            0
          )
          .to(
            ".g-7",
            {
              duration: 1.0,
              alignSelf: "center",
              justifySelf: "start",
              marginLeft: "-25%",
              marginTop: "95%",
              ease: "power2.inOut",
            },
            0
          )

          // Step 3: Animate hidden elements into view with stagger
          .to(
            ".g-9",
            {
              duration: 1.0,
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              delay: 0.1,
              ease: "power.inOut(1.7)",
            },
            0
          )
          .to(
            ".g-8",
            {
              duration: 1.0,
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              delay: 0.1,
              ease: "power.inOut(1.7)",
            },
            0
          )
          .to(
            ".g-10",
            {
              duration: 1.0,
              opacity: 1,
              x: 0,
              y: 0,
              scale: 1,
              delay: 0.3,
              ease: "power.inOut(1.7)",
            },
            0
          );
        // Step 4: Cursor animation AFTER grid animation
        tl.to(iconRef.current, {
          opacity: 1, // make cursor visible
          duration: 0.2,
        });

        // First move: halfway towards g-1
        // tl.to(iconRef.current, {
        //   duration: 0.6,
        //   x: () => {
        //     const icon = (
        //       iconRef.current as unknown as HTMLElement
        //     ).getBoundingClientRect();
        //     const g1 = (
        //       g1Ref.current as unknown as HTMLElement
        //     ).getBoundingClientRect();
        //     return (g1.left - icon.left + g1.width / 2) / 2; // halfway X
        //   },
        //   y: () => {
        //     const icon = (
        //       iconRef.current as unknown as HTMLElement
        //     ).getBoundingClientRect();
        //     const g1 = (
        //       g1Ref.current as unknown as HTMLElement
        //     ).getBoundingClientRect();
        //     return (g1.top - icon.top + g1.height / 5) / 2; // halfway Y
        //   },
        //   ease: "bounce.Out",
        // });
        // Step 4: Cursor animation AFTER grid animation
        tl.to(iconRef.current, {
          opacity: 1,
          duration: 0.2,
        }).to(iconRef.current, {
          duration: 0.6,
          x: () => {
            const icon = (
              iconRef.current as unknown as HTMLElement
            ).getBoundingClientRect();
            const g1 = (
              g1Ref.current as unknown as HTMLElement
            ).getBoundingClientRect();
            return g1.left - icon.left ;
          },
          y: () => {
            const icon = (
              iconRef.current as unknown as HTMLElement
            ).getBoundingClientRect();
            const g1 = (
              g1Ref.current as unknown as HTMLElement
            ).getBoundingClientRect();
            return g1.top - icon.top + g1.height / 8;
          },
          ease: "bounce.Out",
          onComplete: () => {
          
            setIsMouseActive(true);
            gsap.to("#g1-overlay", {
              opacity: 1,
              duration: 0.4,
              pointerEvents: "auto",
            });
          },
        }).to(iconRef.current, {
          delay:0.5,
          rotate:-75
        });
        tl.to(containerRef.current, {
        opacity: 0,
        duration: 1.1,
        ease: "power2.inOut",
      }).to(
        feedRef.current,  
        {
          opacity: 1,
          duration: 1.1,
          ease: "power2.inOut",
        },
        "+=0.1"
      ).to(iconRef.current, {
        x: () => {
            const icon = (
              iconRef.current as unknown as HTMLElement
            ).getBoundingClientRect();
            const feed = (
              feedRef.current as unknown as HTMLElement
            ).getBoundingClientRect();
            return feed.right - icon.right  + feed.right/25 ;
          },
  y: () => {
    const icon = (iconRef.current as unknown as HTMLElement).getBoundingClientRect();
    const feed = (feedRef.current as unknown as HTMLElement).getBoundingClientRect();
    return feed.bottom - icon.top;
  },
  duration: 1.5,
  ease: "power2.inOut"
});
  // }, containerRef);
      } else {
        // Create timeline for deactivation
        const tl = gsap.timeline();
        timelineRef.current = tl;

        // Reverse the process
        tl.to([".g-8", ".g-9", ".g-10"], {
          duration: 0.3,
          opacity: 0,
          scale: 0.8,
          ease: "power2.in",
        })
          .to(".g-9", {
            x: 30, // from bottom-right
            y: 30,
          })
          .to(".g-10", {
            x: -30, // from top-left
            y: -30,
          })
          .to(".g-8", {
            x: 30, // from right
            y: 0,
          })
          .to(
            [".g-1", ".g-2", ".g-3", ".g-4", ".g-5", ".g-6", ".g-7"],
            {
              duration: 0.6,
              marginTop: "",
              marginLeft: "",
              alignSelf: "",
              justifySelf: "",
              ease: "power2.inOut",
            },
            0
          );
      }
    }, containerRef);

    return () => {
      ctx.revert();
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [animationActive]);
  return (
    <div
      className="relative w-full min-h-screen max-h-[900px] 3xl:min-h-fit items-center overflow-hidden hidden xl:flex"

    >
      <div
        ref={iconRef}
        className="absolute z-20 opacity-0"
        style={{
          left: "12%",
          top: "0px",
          pointerEvents: "none",
        }}
      >
        <img src={isMouseActive ? activeMouse : mouse} alt="" />
      </div>
      <div className={`ml-auto ${animationActive ? "mr-10" : "mr-32"}`}>
        <div
          ref={containerRef}
          className={`${animationActive ? "mansory-animationActive" : "mansory"} transition-all ease-in-out duration-700`}
          style={{
            opacity: 1,
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr 1.5fr",
            gridTemplateRows: "1fr 1fr 1fr",
            maxHeight: animationActive ? "650px" : "436px",
            gridTemplateAreas: animationActive
              ? `"left-image first-middle-image second-middle-image end-image"
         "left-image first-middle-image second-middle-image end-image"
         "left-image first-middle-image second-middle-image end-image"`
              : `"left-image first-middle-image second-middle-image end-image"
         ". first-middle-image second-middle-image end-image"
         ". first-middle-image second-middle-image end-image"`,
          }}
        >
          <div
            ref={g1Ref}
            className="relative g-1 w-32"
            style={{ gridArea: "left-image" }}
          >
            <img src={img1} alt="" className="w-full h-auto" />

            {/* Overlay */}
            <div
              id="g1-overlay"
              className="absolute top-[3.5px] left- w-[120px] h-[178.9px] bg-white/65 flex items-center justify-center rounded-md opacity-0 pointer-events-none"
            >
              <button className="bg-white text-primary px-4 py-2 rounded-lg shadow-md font-semibold hover:bg-gray-100">
                Follow
              </button>
            </div>
          </div>
          <img
            src={img3}
            alt=""
            className="g-2 w-32 h-auto"
            style={{ gridArea: "first-middle-image" }}
          />
          <img
            src={img2}
            alt=""
            className="g-3 w-32 h-auto"
            style={{ gridArea: "first-middle-image" }}
          />
          <img
            src={img4}
            alt=""
            className="g-4 w-32 h-auto"
            style={{ gridArea: "second-middle-image" }}
          />
          <img
            src={img5}
            alt=""
            className="g-5 w-32 h-auto"
            style={{ gridArea: "second-middle-image" }}
          />
          <img
            src={img6}
            alt=""
            className="g-6 w-40 h-auto"
            style={{ gridArea: "end-image" }}
          />
          <img
            src={img7}
            alt=""
            className="g-7 w-32 h-auto"
            style={{ gridArea: "end-image" }}
          />
          <img
            src={img8}
            alt=""
            className="g-8 w-40 h-auto"
            style={{
              gridArea: "left-image",
              opacity: 0,
              marginTop: animationActive ? "160%" : "0%",
            }}
          />
          <img
            src={img9}
            alt=""
            className="g-9 w-32 h-auto"
            style={{
              gridArea: "second-middle-image",
              opacity: 0,
              alignSelf: animationActive ? "center" : "normal",
              marginTop: animationActive ? "195%" : "0%",
              justifySelf: animationActive ? "start" : "normal",
              marginLeft: animationActive ? "-20%" : "0%",
            }}
          />
          <img
            src={img10}
            alt=""
            className="g-10 w-32 h-auto"
            style={{
              gridArea: "first-middle-image",
              opacity: 0,
              alignSelf: animationActive ? "start" : "normal",
            }}
          />
        </div>
      </div>
      <div
        id="feed-container"
        ref={feedRef}
        className="absolute inset-0 flex items-center justify-end-safe opacity-0 z-10 mr-10"
      >
        <img
          src={Feed}
          alt="Feed"
          className="w-[] h-auto"
        />
      </div>
    </div>
  );
};

export default ImageGridAnimation;
