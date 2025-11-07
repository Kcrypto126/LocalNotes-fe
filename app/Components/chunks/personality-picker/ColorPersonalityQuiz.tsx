// import { useState, useEffect } from "react";
// import { Icon } from "@iconify/react";

// interface ColorPersonalityQuizProps {
//   open?: boolean;
//   onClose?: () => void;
// }

// const ColorPersonalityQuiz = ({ open, onClose }: ColorPersonalityQuizProps) => {
//   const [internalOpen, setInternalOpen] = useState(true);
//   const [currentStep, setCurrentStep] = useState(0);
//   const [answers, setAnswers] = useState<Record<number, number>>({});

//   const isOpen = open !== undefined ? open : internalOpen;

//   const handleClose = () => {
//     if (onClose) onClose();
//     else setInternalOpen(false);
//   };

//   useEffect(() => {
//     if (open !== undefined) setInternalOpen(open);
//   }, [open]);

//   const questions = [
//     [
//       { id: 1, question: "Ambiance or Taste?", leftLabel: "Ambiance", rightLabel: "Taste", leftColor: "#3B82F6", rightColor: "#EF4444" },
//       { id: 2, question: "Loud and Lively or Quiet and Peaceful?", leftLabel: "Loud and Lively", rightLabel: "Quiet and Peaceful", leftColor: "#EF4444", rightColor: "#3B82F6" },
//       { id: 3, question: "Popular Spot or Hidden Gem?", leftLabel: "Popular Spot", rightLabel: "Hidden Gem", leftColor: "#F97316", rightColor: "#F97316" },
//       { id: 4, question: "Cultural Experience or Scenic View?", leftLabel: "Cultural Experience", rightLabel: "Scenic View", leftColor: "#10B981", rightColor: "#10B981" },
//       { id: 5, question: "Morning Coffee Shop or Late Night Lounge?", leftLabel: "Morning Coffee Shop", rightLabel: "Late Night Lounge", leftColor: "#3B82F6", rightColor: "#EF4444" },
//     ],
//     [
//       { id: 6, question: "Spontaneous Adventure or Well-Planned Day?", leftLabel: "Spontaneous Adventure", rightLabel: "Well-Planned Day", leftColor: "#F97316", rightColor: "#0D9488" },
//       { id: 7, question: "Visual Aesthetic or Comfort?", leftLabel: "Visual Aesthetic", rightLabel: "Comfort", leftColor: "#8B5CF6", rightColor: "#9CA3AF" },
//       { id: 8, question: "Nature Hike or City Walk?", leftLabel: "Nature Hike", rightLabel: "City Walk", leftColor: "#10B981", rightColor: "#F59E0B" },
//       { id: 9, question: "Budget-Friendly or Premium Experience?", leftLabel: "Budget-Friendly", rightLabel: "Premium Experience", leftColor: "#9CA3AF", rightColor: "#8B5CF6" },
//       { id: 10, question: "Big Group Outing or Solo Exploration?", leftLabel: "Big Group Outing", rightLabel: "Solo Exploration", leftColor: "#F59E0B", rightColor: "#3B82F6" },
//     ],
//     [
//     { id: 11, question: 'High Design or Down-to-Earth?', leftLabel: 'High Design', rightLabel: 'Down-to-Earth', leftColor: '#8B5CF6', rightColor: '#10B981' },
//     { id: 12, question: 'Beach Day or Mountain Getaway?', leftLabel: 'Beach Day', rightLabel: 'Mountain Getaway', leftColor: '#F97316', rightColor: '#10B981' },
//     { id: 13, question: 'Known Crowd or New Faces?', leftLabel: 'Known Crowd', rightLabel: 'New Faces', leftColor: '#3B82F6', rightColor: '#F59E0B' },
//     { id: 14, question: 'Food-Driven or Atmosphere-Driven Experience?', leftLabel: 'Food-Driven', rightLabel: 'Atmosphere-Driven Experience', leftColor: '#EF4444', rightColor: '#3B82F6' },
//     { id: 15, question: 'Structured Activity or Freestyle Wandering?', leftLabel: 'Structured Activity', rightLabel: 'Freestyle Wandering', leftColor: '#059669', rightColor: '#F97316' },
//   ],
//   [
//     { id: 16, question: 'Casual Spot or Upscale Venue?', leftLabel: 'Casual Spot', rightLabel: 'Upscale Venue', leftColor: '#9CA3AF', rightColor: '#8B5CF6' },
//     { id: 17, question: 'Artistic Environment or Functional Simplicity?', leftLabel: 'Artistic Environment', rightLabel: 'Functional Simplicity', leftColor: '#8B5CF6', rightColor: '#059669' },
//     { id: 18, question: 'Frequent Familiar Places or Constantly Discover New Ones?', leftLabel: 'Frequent Familiar Places', rightLabel: 'Constantly Discover New Ones', leftColor: '#3B82F6', rightColor: '#F59E0B' },
//     { id: 19, question: 'Indoor Relaxation or Outdoor Movement?', leftLabel: 'Indoor Relaxation', rightLabel: 'Outdoor Movement', leftColor: '#059669', rightColor: '#EF4444' },
//     { id: 20, question: 'Active Adventure or Calm Observation?', leftLabel: 'Active Adventure', rightLabel: 'Calm Observation', leftColor: '#F97316', rightColor: '#3B82F6' },
//   ],
//   [
//     { id: 21, question: 'Guided Experience or Self-Exploration?', leftLabel: 'Guided Experience', rightLabel: 'Self-Exploration', leftColor: '#059669', rightColor: '#F97316' },
//     { id: 22, question: 'Low-Intensity Hike or High-Intensity Hike?', leftLabel: 'Low-Intensity Hike', rightLabel: 'High-Intensity Hike', leftColor: '#059669', rightColor: '#EF4444' },
//     { id: 23, question: 'Wellness-Focused Spot or High-Energy Experience?', leftLabel: 'Wellness-Focused Spot', rightLabel: 'High-Energy Experience', leftColor: '#059669', rightColor: '#F97316' },
//   ]
//   ];

//   const totalSteps = questions.length;
//   const currentQuestions = questions[currentStep];

//   const handleSliderChange = (id: number, value: number) => {
//     setAnswers({ ...answers, [id]: value });
//   };

//   const getSliderValue = (id: number) => answers[id] ?? 50;

//   const interpolateColor = (color1: string, color2: string, factor: number) => {
//     const c1 = color1.match(/\w\w/g)?.map((c) => parseInt(c, 16)) ?? [0, 0, 0];
//     const c2 = color2.match(/\w\w/g)?.map((c) => parseInt(c, 16)) ?? [0, 0, 0];
//     const result = c1.map((v, i) => Math.round(v + (c2[i] - v) * factor));
//     return `rgb(${result.join(",")})`;
//   };

//   const handleNext = () => {
//     if (currentStep < totalSteps - 1) setCurrentStep(currentStep + 1);
//     else handleClose();
//   };

//   const handlePrevious = () => {
//     if (currentStep > 0) setCurrentStep(currentStep - 1);
//   };

//   if (!isOpen) return null;

//   return (
//     <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 no-scrollbar">
//       <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
//         {/* Header */}
//         <div className="relative p-6 border-b">
//           <div className="h-1 bg-gradient-to-r from-red-500 via-purple-500 via-blue-500 to-green-500 absolute top-0 left-0 right-0 rounded-t-2xl" />
//           <button
//             onClick={handleClose}
//             className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 flex items-center gap-1"
//           >
//             Skip <Icon icon="mdi:chevron-right" className="w-4 h-4" />
//           </button>

//           <div className="text-center mt-4">
//             <h2 className="text-3xl font-bold mb-2">Discover Your Color Personality</h2>
//             <p className="text-gray-600">
//               Answer these questions to reveal your unique color profile and unlock personalized recommendations!
//             </p>
//           </div>

//           {/* Progress Bar */}
//           <div className="mt-6">
//             <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
//               <div
//                 className="h-full bg-orange-500 transition-all duration-300"
//                 style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
//               />
//             </div>
//           </div>
//         </div>

//         {/* Questions */}
//         <div className="p-8 space-y-6">
//           {currentQuestions.map((q, index) => {
//             const value = getSliderValue(q.id);
//             const thumbColor = interpolateColor(q.leftColor, q.rightColor, value / 100);
//             const gradientStyle = {
//               background: `linear-gradient(to right, ${q.leftColor} 0%, ${q.leftColor} 50%, ${q.rightColor} 50%, ${q.rightColor} 100%)`,
//             };

//             return (
//               <div key={q.id} className="border border-gray-200 rounded-xl p-6">
//                 <div className="mb-2 text-sm text-gray-500">
//                   Question {(currentStep * 5) + index + 1} of {totalSteps * 5}
//                 </div>
//                 <h3 className="text-xl font-bold mb-4">{q.question}</h3>
//                 <p className="text-gray-500 mb-6">Choose your preference level</p>

//                 <div className="space-y-3">
//                   <div className="relative">
//                     <input
//                       type="range"
//                       min="0"
//                       max="100"
//                       value={value}
//                       onChange={(e) => handleSliderChange(q.id, parseInt(e.target.value))}
//                       className="w-full h-2 rounded-full appearance-none cursor-pointer"
//                       style={{ ...gradientStyle, WebkitAppearance: "none" }}
//                     />
//                     <style>{`
//                       input[type="range"]::-webkit-slider-thumb {
//                         appearance: none;
//                         width: 24px;
//                         height: 24px;
//                         border-radius: 50%;
//                         background: white;
//                         border: 3px solid ${thumbColor};
//                         cursor: pointer;
//                         box-shadow: 0 2px 6px rgba(0,0,0,0.25);
//                         transition: border-color 0.2s ease;
//                       }
//                       input[type="range"]::-moz-range-thumb {
//                         width: 24px;
//                         height: 24px;
//                         border-radius: 50%;
//                         background: white;
//                         border: 3px solid ${thumbColor};
//                         cursor: pointer;
//                         box-shadow: 0 2px 6px rgba(0,0,0,0.25);
//                         transition: border-color 0.2s ease;
//                       }
//                     `}</style>
//                   </div>

//                   <div className="flex justify-between text-sm">
//                     <span style={{ color: q.leftColor }} className="font-medium">{q.leftLabel}</span>
//                     <span style={{ color: q.rightColor }} className="font-medium">{q.rightLabel}</span>
//                   </div>

//                   <div className="text-center font-semibold text-gray-900">
//                     {value}% {q.leftLabel} • {100 - value}% {q.rightLabel}
//                   </div>
//                 </div>
//               </div>
//             );
//           })}
//         </div>

//         {/* Footer */}
//         <div className="p-6 border-t flex justify-between items-center">
//           <button
//             onClick={handlePrevious}
//             disabled={currentStep === 0}
//             className="px-6 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-100 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
//           >
//             <Icon icon="mdi:chevron-left" className="w-4 h-4" />
//             Previous
//           </button>

//           <div className="text-sm text-gray-500">
//             Step {currentStep + 1} of {totalSteps}
//           </div>

//           <button
//             onClick={handleNext}
//             className="px-8 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 flex items-center gap-2"
//           >
//             {currentStep === totalSteps - 1 ? "Submit" : "Next"}
//             <Icon icon="mdi:chevron-right" className="w-4 h-4" />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ColorPersonalityQuiz;

import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import accountService from "~/http/account-api/account.services"; // ✅ Import service

interface ColorPersonalityQuizProps {
  open?: boolean;
  onClose?: () => void;
}

const ColorPersonalityQuiz = ({ open, onClose }: ColorPersonalityQuizProps) => {
  const [internalOpen, setInternalOpen] = useState(true);
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const isOpen = open !== undefined ? open : internalOpen;

  const handleClose = () => {
    if (onClose) onClose();
    else setInternalOpen(false);
  };

  useEffect(() => {
    if (open !== undefined) setInternalOpen(open);
  }, [open]);

  // ✅ Helper: slugify trait names
  const slugify = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  // ✅ The questions remain same...
  const questions = [
    [
      { id: 1, question: "Ambiance or Taste?", leftLabel: "Ambiance", rightLabel: "Taste", leftColor: "#3B82F6", rightColor: "#EF4444" },
      { id: 2, question: "Loud and Lively or Quiet and Peaceful?", leftLabel: "Loud and Lively", rightLabel: "Quiet and Peaceful", leftColor: "#EF4444", rightColor: "#3B82F6" },
      { id: 3, question: "Popular Spot or Hidden Gem?", leftLabel: "Popular Spot", rightLabel: "Hidden Gem", leftColor: "#F97316", rightColor: "#F97316" },
      { id: 4, question: "Cultural Experience or Scenic View?", leftLabel: "Cultural Experience", rightLabel: "Scenic View", leftColor: "#10B981", rightColor: "#10B981" },
      { id: 5, question: "Morning Coffee Shop or Late Night Lounge?", leftLabel: "Morning Coffee Shop", rightLabel: "Late Night Lounge", leftColor: "#3B82F6", rightColor: "#EF4444" },
    ],
    [
      { id: 6, question: "Spontaneous Adventure or Well-Planned Day?", leftLabel: "Spontaneous Adventure", rightLabel: "Well-Planned Day", leftColor: "#F97316", rightColor: "#0D9488" },
      { id: 7, question: "Visual Aesthetic or Comfort?", leftLabel: "Visual Aesthetic", rightLabel: "Comfort", leftColor: "#8B5CF6", rightColor: "#9CA3AF" },
      { id: 8, question: "Nature Hike or City Walk?", leftLabel: "Nature Hike", rightLabel: "City Walk", leftColor: "#10B981", rightColor: "#F59E0B" },
      { id: 9, question: "Budget-Friendly or Premium Experience?", leftLabel: "Budget-Friendly", rightLabel: "Premium Experience", leftColor: "#9CA3AF", rightColor: "#8B5CF6" },
      { id: 10, question: "Big Group Outing or Solo Exploration?", leftLabel: "Big Group Outing", rightLabel: "Solo Exploration", leftColor: "#F59E0B", rightColor: "#3B82F6" },
    ],
    [
    { id: 11, question: 'High Design or Down-to-Earth?', leftLabel: 'High Design', rightLabel: 'Down-to-Earth', leftColor: '#8B5CF6', rightColor: '#10B981' },
    { id: 12, question: 'Beach Day or Mountain Getaway?', leftLabel: 'Beach Day', rightLabel: 'Mountain Getaway', leftColor: '#F97316', rightColor: '#10B981' },
    { id: 13, question: 'Known Crowd or New Faces?', leftLabel: 'Known Crowd', rightLabel: 'New Faces', leftColor: '#3B82F6', rightColor: '#F59E0B' },
    { id: 14, question: 'Food-Driven or Atmosphere-Driven Experience?', leftLabel: 'Food-Driven', rightLabel: 'Atmosphere-Driven Experience', leftColor: '#EF4444', rightColor: '#3B82F6' },
    { id: 15, question: 'Structured Activity or Freestyle Wandering?', leftLabel: 'Structured Activity', rightLabel: 'Freestyle Wandering', leftColor: '#059669', rightColor: '#F97316' },
  ],
  [
    { id: 16, question: 'Casual Spot or Upscale Venue?', leftLabel: 'Casual Spot', rightLabel: 'Upscale Venue', leftColor: '#9CA3AF', rightColor: '#8B5CF6' },
    { id: 17, question: 'Artistic Environment or Functional Simplicity?', leftLabel: 'Artistic Environment', rightLabel: 'Functional Simplicity', leftColor: '#8B5CF6', rightColor: '#059669' },
    { id: 18, question: 'Frequent Familiar Places or Constantly Discover New Ones?', leftLabel: 'Frequent Familiar Places', rightLabel: 'Constantly Discover New Ones', leftColor: '#3B82F6', rightColor: '#F59E0B' },
    { id: 19, question: 'Indoor Relaxation or Outdoor Movement?', leftLabel: 'Indoor Relaxation', rightLabel: 'Outdoor Movement', leftColor: '#059669', rightColor: '#EF4444' },
    { id: 20, question: 'Active Adventure or Calm Observation?', leftLabel: 'Active Adventure', rightLabel: 'Calm Observation', leftColor: '#F97316', rightColor: '#3B82F6' },
  ],
  [
    { id: 21, question: 'Guided Experience or Self-Exploration?', leftLabel: 'Guided Experience', rightLabel: 'Self-Exploration', leftColor: '#059669', rightColor: '#F97316' },
    { id: 22, question: 'Low-Intensity Hike or High-Intensity Hike?', leftLabel: 'Low-Intensity Hike', rightLabel: 'High-Intensity Hike', leftColor: '#059669', rightColor: '#EF4444' },
    { id: 23, question: 'Wellness-Focused Spot or High-Energy Experience?', leftLabel: 'Wellness-Focused Spot', rightLabel: 'High-Energy Experience', leftColor: '#059669', rightColor: '#F97316' },
  ]
  ];

  const totalSteps = questions.length;
  const currentQuestions = questions[currentStep];

  const handleSliderChange = (id: number, value: number) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const getSliderValue = (id: number) => answers[id] ?? 50;

  const interpolateColor = (color1: string, color2: string, factor: number) => {
    const c1 = color1.match(/\w\w/g)?.map((c) => parseInt(c, 16)) ?? [0, 0, 0];
    const c2 = color2.match(/\w\w/g)?.map((c) => parseInt(c, 16)) ?? [0, 0, 0];
    const result = c1.map((v, i) => Math.round(v + (c2[i] - v) * factor));
    return `rgb(${result.join(",")})`;
  };

  const handleNext = async () => {
    // ✅ If last step, submit results
    if (currentStep === totalSteps - 1) {
      await handleSubmit();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  // ✅ Handle Submit
  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      // Flatten all questions
      const allQuestions = questions.flat();

      // Map to required payload
      const payload = allQuestions.map((q) => {
        const leftScore = answers[q.id] ?? 50;
        return {
          left_trait: slugify(q.leftLabel),
          left_trait_score: leftScore,
          right_trait: slugify(q.rightLabel),
          right_trait_score: 100 - leftScore,
        };
      });

      console.log("Submitting payload:", payload);

      const res = await accountService.creatPersonalityProfile(payload);
      console.log(res)
      handleClose();
    } catch (error: any) {
      console.log(error)
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
        {/* HEADER */}
        <div className="relative p-6 border-b">
          <div className="h-1 bg-gradient-to-r from-red-500 via-purple-500 via-blue-500 to-green-500 absolute top-0 left-0 right-0 rounded-t-2xl" />
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 text-gray-500 hover:text-gray-700 flex items-center gap-1"
          >
            Skip <Icon icon="mdi:chevron-right" className="w-4 h-4" />
          </button>

          <div className="text-center mt-4">
            <h2 className="text-3xl font-bold mb-2">Discover Your Color Personality</h2>
            <p className="text-gray-600">
              Answer these questions to reveal your unique color profile and unlock personalized recommendations!
            </p>
          </div>

          {/* Progress Bar */}
          <div className="mt-6">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* QUESTIONS */}
        <div className="p-8 space-y-6">
          {currentQuestions.map((q, index) => {
            const value = getSliderValue(q.id);
            const thumbColor = interpolateColor(q.leftColor, q.rightColor, value / 100);
            const gradientStyle = {
              background: `linear-gradient(to right, ${q.leftColor} 0%, ${q.rightColor} 100%)`,
            };

            return (
              <div key={q.id} className="border border-gray-200 rounded-xl p-6">
                <div className="mb-2 text-sm text-gray-500">
                  Question {(currentStep * 5) + index + 1} of {totalSteps * 5}
                </div>
                <h3 className="text-xl font-bold mb-4">{q.question}</h3>
                <p className="text-gray-500 mb-6">Choose your preference level</p>

                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={value}
                      onChange={(e) => handleSliderChange(q.id, parseInt(e.target.value))}
                      className="w-full h-2 rounded-full appearance-none cursor-pointer"
                      style={{ ...gradientStyle, WebkitAppearance: "none" }}
                    />
                    <style>{`
                      input[type="range"]::-webkit-slider-thumb {
                        appearance: none;
                        width: 24px;
                        height: 24px;
                        border-radius: 50%;
                        background: white;
                        border: 3px solid ${thumbColor};
                        cursor: pointer;
                        box-shadow: 0 2px 6px rgba(0,0,0,0.25);
                      }
                    `}</style>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span style={{ color: q.leftColor }} className="font-medium">{q.leftLabel}</span>
                    <span style={{ color: q.rightColor }} className="font-medium">{q.rightLabel}</span>
                  </div>

                  <div className="text-center font-semibold text-gray-900">
                    {value}% {q.leftLabel} • {100 - value}% {q.rightLabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* FOOTER */}
        <div className="p-6 border-t flex justify-between items-center">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 0}
            className="px-6 py-3 text-gray-700 font-medium rounded-lg hover:bg-gray-100 disabled:opacity-50 flex items-center gap-2"
          >
            <Icon icon="mdi:chevron-left" className="w-4 h-4" />
            Previous
          </button>

          <div className="text-sm text-gray-500">
            Step {currentStep + 1} of {totalSteps}
          </div>

          <button
            onClick={handleNext}
            disabled={isSubmitting}
            className="px-8 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 flex items-center gap-2"
          >
            {isSubmitting ? "Submitting..." : currentStep === totalSteps - 1 ? "Submit" : "Next"}
            {!isSubmitting && <Icon icon="mdi:chevron-right" className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorPersonalityQuiz;

