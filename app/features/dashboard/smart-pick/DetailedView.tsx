import { useState } from "react";
import { Icon } from "@iconify/react";
import illustration from "~/assets/illustrations/chat-bgsvg.svg";
import ColorPersonalityQuiz from "~/Components/chunks/personality-picker/ColorPersonalityQuiz";
import { usePersonalityStore } from "~/stores/personalityStore";
import { useGetPreviousConversations } from "../../../Components/chunks/smart-pick-chunk/useSmartPicks";
import PreviousConversationsSection from "~/Components/chunks/smart-pick-chunk/PreviousConversation";
import OptionMode from "~/Components/chunks/smart-pick-chunk/OptionMode";
import { Link, useParams, useNavigate } from "react-router";
import { useGetDetailedConversation } from "../../../Components/chunks/smart-pick-chunk/useSmartPicks";
import { PATHS } from "~/router/path";
import { useSmartPickStore } from "~/stores/smartPickStore";
import AIRecommendationResult from "~/Components/chunks/smart-pick-chunk/AIRecommendationResult";

const DetailedView = () => {
  const { id } = useParams<{id:string}>();
  const navigate = useNavigate();
  const [personalityPick, setPersonalityPick] = useState(false);
  const { setChatMode } = useSmartPickStore();

  const { detailedConversation, detailedLoading } = useGetDetailedConversation(
    id || ""
  );
  const { profile } = usePersonalityStore();
  const getResultTags = () => {
    if (!detailedConversation?.messages) return [];
    return detailedConversation.messages?.map((tag) => tag.message);
  };
  const topResult = detailedConversation?.results?.find((r) => r.ranking === 1);
  const otherResults = detailedConversation?.results
    ?.filter((r) => r.ranking !== 1)
    .slice(0, 3);

  const colorBreakdown = profile ? profile.color_breakdown : {};
  const sortedColors = Object.entries(colorBreakdown).sort(
    (a: any, b: any) => b[1] - a[1]
  );
  const topColors = sortedColors.slice(0, 3).map(([color]) => color);

  const gradientStyle = {
    background: `linear-gradient(135deg, ${topColors[0]} 0%, ${topColors[1] || topColors[0]} 50%, ${topColors[2] || topColors[1] || topColors[0]} 100%)`,
  };

  return (
    <div className="flex h-full gap-x-8">
      {/* Left Sidebar */}
      <div className="w-64 bg-white border-r border-gray-200 flex flex-col relative h-full">
        <div className="p-4 border-b border-gray-200">
          <button className="flex items-center gap-2 text-gray-700 hover:text-gray-900">
            <Icon icon="ph:pencil-simple" className="w-5 h-5" />
            <span className="font-medium">New chat</span>
          </button>
        </div>

        <div className="flex-1 h-fit max-h-4/5 overflow-y-auto">
          <PreviousConversationsSection />
        </div>

        <div className="bottom-0 flex-0 px-4">
          <div className="bg-orange-50 rounded-lg p-4 mb-4 relative overflow-hidden">
            <h4 className="font-semibold text-gray-900 mb-2 flex items-center gap-2">
              <span>✨</span>
              Describe your event to help us personalize your experience
            </h4>
            <button
              onClick={() => {
                setChatMode("conversation");
                navigate(PATHS.DASHBOARD.SMARTPICKS.url);
              }}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium mt-3"
            >
              Start a chat instead
            </button>
            <img
              src={illustration}
              alt=""
              className="absolute -top-10 right-0 "
            />
          </div>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col bg-white">
        {id && (
          <>
            {detailedLoading ? (
              <div className="bg-orange-50 rounded-2xl p-6">
                <div className="space-y-3 mb-6">
                  <div className="h-4 bg-gray-300 rounded w-full animate-pulse"></div>
                  <div className="h-4 bg-gray-300 rounded w-3/4 animate-pulse"></div>
                </div>

                <div className="bg-white rounded-xl p-5">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                    <div className="flex-1 space-y-3">
                      <div className="h-6 bg-gray-300 rounded w-40 animate-pulse"></div>
                      <div className="h-4 bg-gray-200 rounded w-32 animate-pulse"></div>
                      <div className="space-y-2">
                        <div className="h-3 bg-gray-200 rounded w-48 animate-pulse"></div>
                        <div className="h-3 bg-gray-200 rounded w-56 animate-pulse"></div>
                        <div className="h-3 bg-gray-200 rounded w-40 animate-pulse"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col relative h-fit p-6">

                <AIRecommendationResult conversation={detailedConversation!} />

              </div>
            )}
          </>
        )}
      </div>

      <div className="w-80 bg-white border-l border-gray-200 p-6">
        {profile !== null ? (
          <div
            className=" text-white rounded-2xl p-6 mb-6"
            style={gradientStyle}
          >
            <div className="flex items-center gap-3 mb-4">
              <Icon icon="ph:lightbulb" className="w-8 h-8" />
              <div>
                <h3 className="font-bold madimi-one-regular">
                  Your Personality Type
                </h3>
              </div>
            </div>
            <p className="text-lg font-bold text-teal-50 mb-4">
              {profile?.tags}
            </p>
            <p className="text-sm text-teal-50 mb-4">{profile?.description}</p>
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
              Take this short personality quiz to unlock smart picks made just
              for you. The more details you share, the better we can match you
              with local gems that fit your vibe!
            </p>
            <button
              className="w-full bg-white text-teal-600 py-2 px-4 rounded-lg font-medium hover:bg-teal-50"
              onClick={() => setPersonalityPick(true)}
            >
              Take personality test
            </button>
          </div>
        )}

        {/* <div>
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
        </div> */}
      </div>
      {personalityPick && (
        <ColorPersonalityQuiz
          onClose={() => setPersonalityPick(false)}
          open={personalityPick}
        />
      )}
    </div>
  );
};

export default DetailedView;
