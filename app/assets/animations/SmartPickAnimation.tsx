import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import one from "~/assets/images/p-one.png";
import two from "~/assets/images/p-two.png";
import three from "~/assets/images/p-three.png";
import four from "~/assets/images/p-four.png";
import five from "~/assets/images/p-five.png";
import six from "~/assets/images/p-six.png";
import sparkle from "~/assets/icons/Sparkle.svg"

const steps = [
  {
    question: "What's the occasion?",
    options: ["Date", "Hangout", "Adventure", "Solo", "Tourist", "Just Curious"],
  },
  {
    question: "What time of the day?",
    options: ["Morning", "Afternoon", "Evening"],
  },
  {
    question:
      "Want smarter results? Use personality. Want fast picks? Choose a vibe.",
    options: ["Personality", "Vibe"],
  },
];
const results = [
  { id: 1, icon: one, text: "3 Birrel Avenue" },
  { id: 2, icon: two, text: "3 Birrel Avenue" },
  { id: 3, icon: three, text: "3 Birrel Avenue" },
  { id: 4, icon: four, text: "3 Birrel Avenue" },
  { id: 5, icon: five, text: "3 Birrel Avenue" },
  { id: 6, icon: six, text: "3 Birrel Avenue" },
];

function SmartPickAnimation() {
  const [step, setStep] = useState(0);
  const [hoverIndex, setHoverIndex] = useState(0);
  const [visibleSteps, setVisibleSteps] = useState<number[]>([0]);
  const [showResults, setShowResults] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on client side only
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    // Initial check
    checkIfMobile();
    
    // Add resize listener
    window.addEventListener('resize', checkIfMobile);
    
    // Cleanup
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);


  // Reset animation state
  const resetAnimation = () => {
    setStep(0);
    setHoverIndex(0);
    setVisibleSteps([0]);
    setShowResults(false);
  };

  // Start animation when hover begins (only if not already animating)
  const handleHoverStart = () => {
    if (!isAnimating && !showResults) {
      resetAnimation();
      setIsAnimating(true);
    }
  };

  // Step through animation
  useEffect(() => {
    if (!isAnimating) return;

    if (step < steps.length) {
      const highlightIndex =
        step === 0 ? 0 : step === 1 ? steps[1].options.length - 1 : 0;
      setHoverIndex(highlightIndex);

      const timeout = setTimeout(() => {
        if (step + 1 < steps.length) {
          setStep(step + 1);
          setVisibleSteps((prev) => [...prev, step + 1]);
        } else {
          // After last step completes, show results
          setTimeout(() => {
            setShowResults(true);
            setIsAnimating(false);
          }, 700);
        }
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [step, isAnimating]);

  // Grid layout helper
  const getGridColumns = (optionsCount: number) => {
    if (optionsCount === 6) return "grid-cols-2 lg:grid-cols-4";
    if (optionsCount === 3) return "grid-cols-2 lg:grid-cols-3";
    if (optionsCount === 2) return "grid-cols-2";
    return "grid-cols-1";
  };
  const getFilteredResult = () =>{
    return isMobile ? results.slice(0, 3) : results
  }
  return (
    <div
      className="flex flex-col items-center min-h-fit  text-gray-900 p-4"
      onMouseEnter={()=>{
        handleHoverStart()
      }}
    >
      <AnimatePresence>
        {/* Questions + Options */}
        {!showResults && (
          <div className="flex-col gap-6 w-full max-w-4xl flex transition duration-700 ease-in-out">
            <div className="flex flex-col gap-10">
              {visibleSteps.map((s) => (
                <motion.div
                  key={`step-${s}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col gap-4"
                >
                  <motion.div className="text-xl flex items-center gap-x-3 font-medium mb-2 black w-4/5 lg:w-3/5">
                    <img src={sparkle} alt="" /> {steps[s].question}
                  </motion.div>

                  <motion.ul
                    className={`grid ${getGridColumns(
                      steps[s].options.length
                    )} gap-4`}
                  >
                    {steps[s].options.map((option, index) => (
                      <motion.li
                        key={index}
                        className={`relative px-4 py-3 rounded-lg transition-colors text-center text-nowrap ${
                          s === step && index === hoverIndex && isAnimating
                            ? "bg-primary text-black"
                            : "bg-[#F5F5F5] text-black/40"
                        }`}
                      >
                        {option}

                        {s === step && index === hoverIndex && isAnimating && (
                          <motion.div
                            layoutId="mouse"
                            transition={{
                              type: "spring",
                              stiffness: 300,
                              damping: 30,
                            }}
                            className="absolute left-10 top-1/2 -translate-y-1/2"
                          >
                            <Icon
                              icon="mdi:cursor-default-click"
                              className="text-white"
                              width={22}
                              height={22}
                            />
                          </motion.div>
                        )}
                      </motion.li>
                    ))}
                  </motion.ul>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        {showResults && (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="w-full transition duration-700 ease-in-out"
          >
            <div className="text-2xl flex items-center gap-x-3 font-medium mb-8">
              <img src={sparkle} alt="" /> Based on your likes and lists....
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:gap-x-1 2xl:gap-x-3 gap-y-5">
              {getFilteredResult().map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    delay: i * 0.15,
                    type: "spring",
                    stiffness: 250,
                    damping: 22,
                  }}
                  className="lg:pl-3 lg:pr-6 py-3 rounded-3xl bg-white flex shadow-sm items-center lg:gap-3 2xl:gap-4"
                >
                  {item.icon && (
                    <img src={item.icon} alt="" className="w-20 xl:w-24 2xl:w-32" />
                  )}
                  <div className="font-medium">
                    <p className="text-xs lg:text-[13px] xl:text-base 2xl:text-xl text-nowrap font-semibold">
                      {item.text}
                    </p>
                    <span className="flex items-center gap-x-2 text-xs xl:text-sm text-gray-500">
                      <Icon
                        icon="famicons:location-sharp"
                        width="12"
                        height="12"
                        style={{ color: "#E76E04" }}
                      />
                      10 Mtr
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SmartPickAnimation;
