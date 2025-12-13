import { useState, useEffect } from "react";
import { Icon } from "@iconify/react";
import accountService from "~/http/account-api/account.services";
import { usePersonalityStore } from "~/stores/personalityStore";
import { useUserStore } from "~/stores/UserStore";

interface ColorPersonalityQuizProps {
  open?: boolean;
  onClose?: () => void;
}

const ColorPersonalityQuiz = ({ open, onClose }: ColorPersonalityQuizProps) => {
  const [internalOpen, setInternalOpen] = useState(true);
  const {user} = useUserStore()
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [personalityData, setPersonalityData] = useState<any>(null);
  const {profile, setProfile} = usePersonalityStore()

  const isOpen = open !== undefined ? open : internalOpen;

  const handleClose = () => {
    if (onClose) onClose();
    else setInternalOpen(false);
  };

  useEffect(() => {
    if (open !== undefined) setInternalOpen(open);
  }, [open]);

  const slugify = (text: string) =>
    text.toLowerCase().replace(/\s+/g, "-").replace(/[^\w-]+/g, "");

  const questions = [
    [
      { id: 1, question: "Ambiance or Taste?", leftLabel: "Ambiance", rightLabel: "Taste", leftColor: "#3B82F6", rightColor: "#EF4444" },
      { id: 2, question: "Loud and Lively or Quiet and Peaceful?", leftLabel: "Loud and Lively", rightLabel: "Quiet and Peaceful", leftColor: "#EF4444", rightColor: "#3B82F6" },
      { id: 3, question: "Popular Spot or Hidden Gem?", leftLabel: "Popular Spot", rightLabel: "Hidden Gem", leftColor: "#F59E0B", rightColor: "#E76E04" },
      { id: 4, question: "Cultural Experience or Scenic View?", leftLabel: "Cultural Experience", rightLabel: "Scenic View", leftColor: "#10B981", rightColor: "#008080" },
      { id: 5, question: "Morning Coffee Shop or Late Night Lounge?", leftLabel: "Morning Coffee Shop", rightLabel: "Late Night Lounge", leftColor: "#3B82F6", rightColor: "#EF4444" },
    ],
    [
      { id: 6, question: "Spontaneous Adventure or Well-Planned Day?", leftLabel: "Spontaneous Adventure", rightLabel: "Well-Planned Day", leftColor: "#E76E04", rightColor: "#008080" },
      { id: 7, question: "Visual Aesthetic or Comfort?", leftLabel: "Visual Aesthetic", rightLabel: "Comfort", leftColor: "#8B5CF6", rightColor: "#A9A9A9" },
      { id: 8, question: "Nature Hike or City Walk?", leftLabel: "Nature Hike", rightLabel: "City Walk", leftColor: "#10B981", rightColor: "#F59E0B" },
      { id: 9, question: "Budget-Friendly or Premium Experience?", leftLabel: "Budget-Friendly", rightLabel: "Premium Experience", leftColor: "#A9A9A9", rightColor: "#8B5CF6" },
      { id: 10, question: "Big Group Outing or Solo Exploration?", leftLabel: "Big Group Outing", rightLabel: "Solo Exploration", leftColor: "#F59E0B", rightColor: "#3B82F6" },
    ],
    [
      { id: 11, question: 'High Design or Down-to-Earth?', leftLabel: 'High Design', rightLabel: 'Down-to-Earth', leftColor: '#8B5CF6', rightColor: '#10B981' },
      { id: 12, question: 'Beach Day or Mountain Getaway?', leftLabel: 'Beach Day', rightLabel: 'Mountain Getaway', leftColor: '#F59E0B', rightColor: '#10B981' },
      { id: 13, question: 'Known Crowd or New Faces?', leftLabel: 'Known Crowd', rightLabel: 'New Faces', leftColor: '#3B82F6', rightColor: '#F59E0B' },
      { id: 14, question: 'Food-Driven or Atmosphere-Driven Experience?', leftLabel: 'Food-Driven', rightLabel: 'Atmosphere-Driven Experience', leftColor: '#EF4444', rightColor: '#3B82F6' },
      { id: 15, question: 'Structured Activity or Freestyle Wandering?', leftLabel: 'Structured Activity', rightLabel: 'Freestyle Wandering', leftColor: '#008080', rightColor: '#E76E04' },
    ],
    [
      { id: 16, question: 'Casual Spot or Upscale Venue?', leftLabel: 'Casual Spot', rightLabel: 'Upscale Venue', leftColor: '#A9A9A9', rightColor: '#8B5CF6' },
      { id: 17, question: 'Artistic Environment or Functional Simplicity?', leftLabel: 'Artistic Environment', rightLabel: 'Functional Simplicity', leftColor: '#8B5CF6', rightColor: '#008080' },
      { id: 18, question: 'Frequent Familiar Places or Constantly Discover New Ones?', leftLabel: 'Frequent Familiar Places', rightLabel: 'Constantly Discover New Ones', leftColor: '#3B82F6', rightColor: '#E76E04' },
      { id: 19, question: 'Indoor Relaxation or Outdoor Movement?', leftLabel: 'Indoor Relaxation', rightLabel: 'Outdoor Movement', leftColor: '#008080', rightColor: '#EF4444' },
      { id: 20, question: 'Active Adventure or Calm Observation?', leftLabel: 'Active Adventure', rightLabel: 'Calm Observation', leftColor: '#E76E04', rightColor: '#3B82F6' },
    ],
    [
      { id: 21, question: 'Guided Experience or Self-Exploration?', leftLabel: 'Guided Experience', rightLabel: 'Self-Exploration', leftColor: '#10B981', rightColor: '#E76E04' },
      { id: 22, question: 'Low-Intensity Hike or High-Intensity Hike?', leftLabel: 'Low-Intensity Hike', rightLabel: 'High-Intensity Hike', leftColor: '#008080', rightColor: '#EF4444' },
      { id: 23, question: 'Wellness-Focused Spot or High-Energy Experience?', leftLabel: 'Wellness-Focused Spot', rightLabel: 'High-Energy Experience', leftColor: '#008080', rightColor: '#F59E0B' },
      { id: 24, question: 'Local Favorites or Trendy New Openings?', leftLabel: 'Local Favorites', rightLabel: 'Trendy New Openings', leftColor: '#10B981', rightColor: '#EF4444' },
      { id: 25, question: 'Fast Paced Energy or Relaxed Vibe?', leftLabel: 'Fast Paced Energy', rightLabel: 'Relaxed Vibe', leftColor: '#EF4444', rightColor: '#008080' },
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

  const calculateColorBreakdown = () => {
    const allQuestions = questions.flat();
    const colorCounts: Record<string, number> = {};
    
    allQuestions.forEach((q) => {
      const value = answers[q.id] ?? 50;
      const leftPercent = value;
      const rightPercent = 100 - value;
      
      colorCounts[q.leftColor] = (colorCounts[q.leftColor] || 0) + leftPercent;
      colorCounts[q.rightColor] = (colorCounts[q.rightColor] || 0) + rightPercent;
    });

    const total = Object.values(colorCounts).reduce((sum, val) => sum + val, 0);
    const percentages: Record<string, number> = {};
    
    Object.entries(colorCounts).forEach(([color, count]) => {
      percentages[color] = Math.round((count / total) * 100);
    });

    return percentages;
  };

  const handleNext = async () => {
    if (currentStep === totalSteps - 1) {
      await handleSubmit();
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true);

      const allQuestions = questions.flat();
      const payload = allQuestions.map((q) => {
        const leftScore = answers[q.id] ?? 50;
        return {
          left_trait: slugify(q.leftLabel),
          left_trait_score: leftScore,
          right_trait: slugify(q.rightLabel),
          right_trait_score: 100 - leftScore,
        };
      });

      const res = await accountService.creatPersonalityProfile(payload);
      
      if (res.data) {
        console.log(res.data)
        localStorage.setItem("color_breakdown", res.data.data.color_breakdown.toString())
        setPersonalityData(res.data.data.color_breakdown);
        setProfile(res.data.data)
        setShowResults(true);
      }
    } catch (error: any) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRetake = () => {
    setShowResults(false);
    setCurrentStep(0);
    setAnswers({});
    setPersonalityData(null);
  };

  if (!isOpen) return null;
  if (isSubmitting) {
    const colorBreakdown = calculateColorBreakdown();
    const sortedColors = Object.entries(colorBreakdown).sort((a, b) => b[1] - a[1]);

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-4xl p-12">
          <div className="h-1 bg-gradient-to-r from-red-500 via-purple-500 via-blue-500 to-green-500 absolute top-0 left-0 right-0 rounded-t-2xl" />
          
          <div className="text-center mb-8">
            <h2 className="text-4xl font-bold mb-4">Your Color Personality Profile</h2>
            <p className="text-gray-600">
              Here's your unique color breakdown that will power your personalized recommendations!
            </p>
          </div>

          <div className="mb-8">
            <div className="h-2 bg-orange-500 rounded-full mb-8" />
            
            <div className="flex rounded-full overflow-hidden h-16 mb-12">
              {sortedColors.map(([color, percent]) => (
                <div
                  key={color}
                  style={{ backgroundColor: color, width: `${percent}%` }}
                  className="flex items-center justify-center text-white font-semibold text-sm"
                >
                  {percent >= 5 && `${percent}%`}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-24 h-24 mb-4">
              <div className="w-full h-full border-8 border-orange-500 border-t-transparent rounded-full animate-spin" />
            </div>
            <p className="text-lg text-gray-700">loading your result</p>
          </div>
        </div>
      </div>
    );
  }

  if (showResults && personalityData) {
    const colorBreakdown = profile ? profile.color_breakdown : {};
    const sortedColors = Object.entries(colorBreakdown).sort((a: any, b: any) => b[1] - a[1]);
    const topColors = sortedColors.slice(0, 3).map(([color]) => color);
    
    const gradientStyle = {
      background: `linear-gradient(135deg, ${topColors[0]} 0%, ${topColors[1] || topColors[0]} 50%, ${topColors[2] || topColors[1] || topColors[0]} 100%)`
    };
    console.log(colorBreakdown)

    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-2xl w-full max-w-2xl p-12">
          <div className="h-1 gradient-to-r from-red-500 via-blue-500 to-green-500 absolute top-0 left-0 right-0 rounded-t-2xl" />
          
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Your Personality</h2>
          </div>

          <div className="flex flex-col items-center">
            <div 
              className="w-72 h-96 rounded-3xl p-8 flex flex-col items-center justify-center text-white relative mb-8"
              style={gradientStyle}
            >
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center mb-6">
                <Icon icon="ph:user-circle" className="w-12 h-12" />
              </div>
              
              <h3 className="text-2xl font-bold mb-2">{user?.name}</h3>
              <p className="text-white/90 mb-4 text-center">{profile?.tags}</p>
              
              <div className="mt-4 text-white/70 text-sm">
                Tap to flip
              </div>
            </div>

            <button
              onClick={handleRetake}
              className="w-full max-w-xs bg-orange-500 hover:bg-orange-600 text-white py-3 px-6 rounded-lg font-medium mb-4"
            >
              Retake Quiz
            </button>

            <button
              onClick={handleClose}
              className="w-full max-w-xs bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 py-3 px-6 rounded-lg font-medium"
            >
              Start Exploring your picks
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Questions State
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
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

          <div className="mt-6">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-orange-500 transition-all duration-300"
                style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
              />
            </div>
          </div>
        </div>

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
                      input[type="range"]::-moz-range-thumb {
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
            className="px-8 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 flex items-center gap-2"
          >
            {currentStep === totalSteps - 1 ? "Submit" : "Next"}
            <Icon icon="mdi:chevron-right" className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ColorPersonalityQuiz;
