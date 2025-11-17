import { useState } from "react";
import { Icon } from "@iconify/react";
import illustration from "~/assets/illustrations/chat-bgsvg.svg"
import ColorPersonalityQuiz from "~/Components/chunks/personality-picker/ColorPersonalityQuiz";
import { usePersonalityStore } from "~/stores/personalityStore";

const index = () => {
  const [personalityPick, setPersonalityPick] = useState(false)
  const [chatMode, setChatMode] = useState<"options" | "conversation">(
    "options"
  );
  const [selectedOccasion, setSelectedOccasion] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [selectedMode, setSelectedMode] = useState<"Personality" | "Vibes">(
    "Personality"
  );
    const {profile, setProfile} = usePersonalityStore()
  const [selectedPersonalityOption, setSelectedPersonalityOption] =
    useState<string>("");
    const [selectedVibeOption, setSelectedVibeOption] =
    useState<string>("");
  const [messages, setMessages] = useState<any[]>([]);
  const [inputValue, setInputValue] = useState("");

    const colorBreakdown = profile ? profile.color_breakdown : {};
    const sortedColors = Object.entries(colorBreakdown).sort((a: any, b: any) => b[1] - a[1]);
    const topColors = sortedColors.slice(0, 3).map(([color]) => color);
    
    const gradientStyle = {
      background: `linear-gradient(135deg, ${topColors[0]} 0%, ${topColors[1] || topColors[0]} 50%, ${topColors[2] || topColors[1] || topColors[0]} 100%)`
    };

  const occasions = [
    "Date",
    "Hangout",
    "Adventure",
    "Solo",
    "Tourist",
    "Just Curious",
  ];
  const times = ["Morning", "Afternoon", "Evening"];
  const personalityOptions = [
    "My Personality Match",
    "Try Something Opposite",
    "Local Vibes",
  ];
  const vibeOptions = [
    "Chill",
    "Romantic",
    "Social",
    "Adventorous",
    "Creative",
    "Peaceful",
    "chill",
    "Trendy",
    "Hidden",
    "Wild",
  ];
  const previousPicks = [
    {
      time: "YESTERDAY",
      picks: [
        "Solo, Afternoon, Personality, Hid...",
        "Date, Afternoon, Vibes, Hidden",
      ],
    },
    {
      time: "LAST 7 DAYS",
      picks: [
        "Hangout, Afternoon, Personality, H...",
        "Solo, Morning, Personality, local vi...",
        "Solo, Afternoon, Personality, Hidden",
      ],
    },
    {
      time: "LAST 30 DAYS",
      picks: [
        "Date, Afternoon, Vibes, Hidden",
        "Hangout, Afternoon, Personality, H...",
        "Solo, Afternoon, Personality, Hidden",
      ],
    },
  ];

  const handleStartChat = () => {
    setChatMode("conversation");
    // Initialize conversation based on selections
    const initialMessages = [
      { type: "user", content: selectedOccasion },
      { type: "ai", content: "Oh great, what time of the day?" },
      { type: "user", content: selectedTime },
      {
        type: "ai",
        content: "Would you like me to link your friends profile?",
      },
      { type: "user", content: "Skip" },
      {
        type: "ai",
        content:
          "I found several great restaurants for you. Here's my top recommendation:",
      },
    ];
    setMessages(initialMessages);
  };

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      setMessages([...messages, { type: "user", content: inputValue }]);
      setInputValue("");
      // Simulate AI response
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { type: "ai", content: "Let me help you with that..." },
        ]);
      }, 500);
    }
  };

  return (
    <div className="flex h-screen gap-x-8">
      {/* Left Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col relative">
        <div className="p-4 border-b border-gray-200">
          <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
            <Icon icon="ph:pencil-simple" className="w-5 h-5" />
            <span className="font-medium">New chat</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="p-4">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">
              PREVIOUS PICKS
            </h3>

            {previousPicks.map((group, idx) => (
              <div key={idx} className="mb-6">
                <h4 className="text-xs font-semibold text-gray-400 mb-2">
                  {group.time}
                </h4>
                {group.picks.map((pick, pickIdx) => (
                  <button
                    key={pickIdx}
                    className="w-full text-left px-3 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-lg mb-1"
                  >
                    {pick}
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

       {chatMode !== "conversation" && (
         <div className="bottom-0 px-4">
          <div className="bg-orange-50 rounded-lg p-4 mb-4 relative overflow-hidden">
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <span>✨</span>
              Describe your event to help us personalize your experience
            </h4>
            <button
              onClick={handleStartChat}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium mt-3"
            >
              Start a chat instead
            </button>
            <img src={illustration} alt="" className="absolute -top-10 right-0 " />
          </div>
        </div>
       )} 
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {chatMode === "options" ? (
          /* Options Mode */
          <div className="flex-1 overflow-y-auto p-8">
            <div className="max-w-3xl">
              {/* Welcome Banner */}
              <div className="bg-primary text-white rounded-2xl p-8 mb-8">
                <div className="flex items-start gap-3 mb-4">
                  <Icon icon="ph:sparkle" className="w-8 h-8" />
                  <h1 className="text-3xl font-bold">Welcome to Smart pick</h1>
                </div>
                <p className="text-orange-50">
                  Discover personalised recommendations just for you, your
                  friends, or your group. Smart Pick uses your lists,
                  preferences and shared connections to find the perfect spots
                  you'll love.
                </p>
              </div>

              {/* What's the occasion */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What's the occasion?
                </h3>
                <div className="flex flex-wrap gap-3">
                  {occasions.map((occasion) => (
                    <button
                      key={occasion}
                      onClick={() => setSelectedOccasion(occasion)}
                      className={`px-6 py-2 rounded-full font-medium transition-colors ${
                        selectedOccasion === occasion
                          ? "bg-orange-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {occasion}
                    </button>
                  ))}
                </div>
              </div>

              {/* What time of day */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  What time of the day?
                </h3>
                <div className="flex flex-wrap gap-3">
                  {times.map((time) => (
                    <button
                      key={time}
                      onClick={() => setSelectedTime(time)}
                      className={`px-6 py-2 rounded-full font-medium transition-colors ${
                        selectedTime === time
                          ? "bg-orange-500 text-white"
                          : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                      }`}
                    >
                      {time}
                    </button>
                  ))}
                </div>
              </div>

              {/* Personality vs Vibes */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Want smarter results? Use personality. Want fast picks? Choose
                  a vibe.
                </h3>
                <div className="flex gap-3 mb-4">
                  <button
                    onClick={() => setSelectedMode("Personality")}
                    className={`px-6 py-2 rounded-full font-medium transition-colors ${
                      selectedMode === "Personality"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Personality
                  </button>
                  <button
                    onClick={() => setSelectedMode("Vibes")}
                    className={`px-6 py-2 rounded-full font-medium transition-colors ${
                      selectedMode === "Vibes"
                        ? "bg-orange-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    Vibes
                  </button>
                </div>
                {selectedMode === "Personality" ? (
                  <div className="flex flex-wrap gap-3">
                    {personalityOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => setSelectedPersonalityOption(option)}
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${
                          selectedPersonalityOption === option
                            ? "bg-orange-500 text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-3">
                    {vibeOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => setSelectedVibeOption(option)}
                        className={`px-6 py-2 rounded-full font-medium transition-colors ${
                          selectedVibeOption === option
                            ? "bg-orange-500 text-white"
                            : "bg-white border border-gray-300 text-gray-700 hover:bg-gray-50"
                        }`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Link Profile */}
              <div className="mb-6">
                <h3 className="font-semibold text-gray-900 mb-3">
                  Link profile
                </h3>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Enter a username, or multiples with commas"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded-lg font-medium">
                    Link
                  </button>
                  <button className="bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 px-6 py-2 rounded-lg font-medium">
                    Skip
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Conversation Mode */
          <div className="flex-1 flex flex-col relative h-full">
            <div className="border-b border-gray-200 p-4">
              <button
                onClick={() => setChatMode("options")}
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900"
              >
                <Icon icon="ph:caret-left" className="w-5 h-5" />
                <span className="font-medium">BACK</span>
              </button>
            </div>

            <div className="flex-1 p-6 overflow-y-scroll pb-12">
              <div className="max-w-3xl mx-auto space-y-4">
                {messages.map((msg, idx) => (
                  <div key={idx}>
                    {msg.type === "user" ? (
                      <div className="flex items-center gap-1 bg-light w-fit px-3 py-1 rounded-md">
                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center shrink-0">
                          <Icon icon="ph:user" className="w-5 h-5 text-white" />
                        </div>
                        <div className=" text-gray-900 px-4">
                          {msg.content}
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-primary">
                          <Icon icon="ph:sparkle" className="w-5 h-5" />
                          <span className="font-medium">{msg.content}</span>
                        </div>

                        {idx === messages.length - 1 && (
                          <div className="bg-orange-50 rounded-xl p-6 mt-4">
                            <p className="text-gray-900 mb-4">
                              Cafe haven is known for excellent coffee and
                              homemade pastries. Perfect for a quiet work
                              session or casual meeting.
                            </p>

                            <div className="bg-white rounded-lg p-4 mb-4">
                              <div className="flex items-start gap-3">
                                <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                  ☕
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h4 className="font-semibold text-gray-900">
                                      Cafe Haven
                                    </h4>
                                    <Icon
                                      icon="mdi:check-decagram"
                                      className="w-4 h-4 text-green-500"
                                    />
                                  </div>
                                  <p className="text-sm text-gray-600 mb-2">
                                    Coffee Place
                                  </p>
                                  <div className="flex items-center gap-4 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                      <Icon
                                        icon="ph:list-bullets"
                                        className="w-4 h-4"
                                      />
                                      Mentioned in 10 lists
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Icon
                                        icon="ph:map-pin"
                                        className="w-4 h-4"
                                      />
                                      123 Main Street, Downtown, NY 10001
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <Icon
                                        icon="ph:phone"
                                        className="w-4 h-4"
                                      />
                                      (555) 123-4567
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>

                            <div>
                              <p className="font-medium text-gray-900 mb-3">
                                Other excellent options:
                              </p>
                              <div className="flex gap-3">
                                {[
                                  {
                                    icon: "🍽️",
                                    name: "Ma...",
                                    type: "Fine...",
                                  },
                                  {
                                    icon: "☕",
                                    name: "Blu...",
                                    type: "Loun...",
                                  },
                                  {
                                    icon: "🧇",
                                    name: "The...",
                                    type: "Coffe...",
                                  },
                                ].map((place, i) => (
                                  <button
                                    key={i}
                                    className="flex items-center gap-2 p-3 bg-white rounded-lg hover:bg-gray-50 border border-gray-200"
                                  >
                                    <span className="text-2xl">
                                      {place.icon}
                                    </span>
                                    <div className="text-left">
                                      <p className="text-sm font-medium text-gray-900">
                                        {place.name}
                                      </p>
                                      <p className="text-xs text-gray-500">
                                        {place.type}
                                      </p>
                                    </div>
                                    <Icon
                                      icon="ph:caret-right"
                                      className="w-4 h-4 text-gray-400"
                                    />
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 bottom-2">
              <div className="max-w-3xl mx-auto flex gap-3">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Reply..."
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  onClick={handleSendMessage}
                  className="bg-orange-500 hover:bg-orange-600 text-white p-3 rounded-lg"
                >
                  <Icon icon="ph:paper-plane-tilt-fill" className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="w-80 bg-white border-l border-gray-200 p-6">
        {profile !== null ? (
          <div className=" text-white rounded-2xl p-6 mb-6" style={gradientStyle}>
          <div className="flex items-center gap-3 mb-4">
            <Icon icon="ph:lightbulb" className="w-8 h-8" />
            <div>
              <h3 className="font-bold madimi-one-regular">Your Personality Type</h3>
            </div>
          </div>
          <p className="text-sm text-teal-50 mb-4">
            This is your personality color!
          </p>
        </div>
        ) : (
          <div className="bg-teal-500 text-white rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Icon icon="ph:lightbulb" className="w-8 h-8" />
            <div>
              <h3 className="font-bold">Pro Tip : How to Get</h3>
              <h3 className="font-bold">Perfect Recommendations</h3>
            </div>
          </div>
          <p className="text-sm text-teal-50 mb-4">
            Take this short personality quiz to unlock smart picks made just for
            you. The more details you share, the better we can match you with
            local gems that fit your vibe!
          </p>
          <button className="w-full bg-white text-teal-600 py-2 px-4 rounded-lg font-medium hover:bg-teal-50" onClick={()=> setPersonalityPick(true)}>
            Take personality test
          </button>
        </div>
        )}

        <div>
          <h3 className="font-bold text-gray-900 mb-4">
            Find places just around the corner
          </h3>
          <div className="bg-gray-100 rounded-lg h-48 mb-4 relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
              Map placeholder
            </div>
          </div>
          <div className="space-y-3">
            {[1, 2].map((i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
              >
                <img
                  src={`https://via.placeholder.com/60`}
                  alt="Place"
                  className="w-16 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">3 Birrel Avenue</h4>
                  <p className="text-sm text-gray-500 flex items-center gap-1">
                    <Icon
                      icon="ph:map-pin"
                      className="w-4 h-4 text-orange-500"
                    />
                    10 Mi Left
                  </p>
                </div>
                <Icon
                  icon="ph:caret-right"
                  className="w-5 h-5 text-orange-500"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      {personalityPick && (
        <ColorPersonalityQuiz 
        onClose={()=>setPersonalityPick(false)}
        open={personalityPick}/>
      )}
    </div>
  );
};

export default index;
