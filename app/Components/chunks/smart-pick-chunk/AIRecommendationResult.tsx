import { useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import type { ConversationMessage, DetailedConversation, Location } from "~/stores/smartPickStore";
import { useNavigate } from "react-router";
import { PATHS } from "~/router/path";

interface Business {
  id: string;
  name: string;
  location: Location | null;
  status: "Verified" | "Unverified" | string;
  business_type: string;
  contact_email: string;
  phone_number: string;
  logo: string | null;
}

interface ConversationResult {
  business: Business | null;
  unverified_business: { name: string } | null;
  description: string;
  id: string;
  ranking: number;
}

interface Message {
  message: string;
  message_type: "VIBE" | "ORIENTATION" | "TIME_OF_DAY" | "OCCASSION" | string;
}


interface Props {
  conversation: DetailedConversation;
}

// ── Helpers ────────────────────────────────────────────────────────────────────
const getLabel = (messages: ConversationMessage[], type: string) =>
  messages.find((m) => m.message_type === type)?.message ?? null;

const getBusinessName = (r: ConversationResult) =>
  r.business?.name ?? r.unverified_business?.name ?? "Unknown";

const getBusinessType = (r: ConversationResult) =>
  r.business?.business_type ?? "Place";

const getPhone = (r: ConversationResult) => r.business?.phone_number ?? null;

const isVerified = (r: ConversationResult) => r.business?.status === "Verified";

const getInitials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();

// ── BusinessLogo ───────────────────────────────────────────────────────────────
const BusinessLogo = ({
  logo,
  name,
  size = "md",
}: {
  logo: string | null;
  name: string;
  size?: "sm" | "md" | "lg";
}) => {
  const sizes = { sm: "w-9 h-9 text-xs", md: "w-12 h-12 text-sm", lg: "w-14 h-14 text-base" };
  if (logo) {
    return (
      <img
        src={logo}
        alt={name}
        className={`${sizes[size]} rounded-xl object-cover flex-shrink-0`}
      />
    );
  }
  return (
    <div
      className={`${sizes[size]} rounded-xl bg-orange-100 text-orange-600 font-bold flex items-center justify-center flex-shrink-0`}
    >
      {getInitials(name)}
    </div>
  );
};

// ── PrimaryCard ────────────────────────────────────────────────────────────────
const PrimaryCard = ({ result }: { result: ConversationResult }) => {
  const name = getBusinessName(result);
  const type = getBusinessType(result);
  const phone = getPhone(result);
  const verified = isVerified(result);

  return (
    <div className="bg-[#faf5ee] rounded-2xl p-5">
      <p className="text-gray-700 text-sm leading-relaxed mb-4">
        {result.description}
      </p>

      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        {/* Business header */}
        <div className="flex items-center gap-3 mb-3">
          <BusinessLogo logo={result.business?.logo ?? null} name={name} size="lg" />
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-gray-900 text-base">{name}</span>
              {verified && (
                <Icon icon="mdi:check-circle" className="w-4 h-4 text-green-500 flex-shrink-0" />
              )}
            </div>
            <span className="text-sm text-gray-500">{type}</span>
          </div>
        </div>

        {/* Meta row */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-gray-500">
          <span className="flex items-center gap-1.5">
            <Icon icon="mdi:clipboard-list-outline" className="w-4 h-4 text-gray-400" />
            Mentioned in lists
          </span>
          {result.business?.location && (
            <span className="flex items-center gap-1.5">
              <Icon icon="mdi:map-marker-outline" className="w-4 h-4 text-gray-400" />
              {result.business.location.city}, {result.business.location.region}
            </span>
          )}
          {phone && (
            <span className="flex items-center gap-1.5">
              <Icon icon="mdi:phone-outline" className="w-4 h-4 text-gray-400" />
              {phone}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

// ── MiniCard ───────────────────────────────────────────────────────────────────
const MiniCard = ({
  result,
  onClick,
  isActive,
}: {
  result: ConversationResult;
  onClick: () => void;
  isActive: boolean;
}) => {
  const name = getBusinessName(result);
  const type = getBusinessType(result);

  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-3 py-2.5 rounded-xl border transition-all text-left min-w-[110px] max-w-[130px] flex-shrink-0 ${
        isActive
          ? "border-orange-400 bg-orange-50"
          : "border-gray-200 bg-white hover:border-orange-200 hover:bg-orange-50/40"
      }`}
    >
      <BusinessLogo logo={result.business?.logo ?? null} name={name} size="sm" />
      <div className="overflow-hidden">
        <p className="text-xs font-medium text-gray-900 truncate">{name}</p>
        <p className="text-xs text-gray-400 truncate">{type}</p>
      </div>
      <Icon icon="mdi:chevron-right" className="w-3.5 h-3.5 text-gray-300 flex-shrink-0 ml-auto" />
    </button>
  );
};

// ── Tags ───────────────────────────────────────────────────────────────────────
const MessageTags = ({ messages }: { messages: Message[] }) => {
  const tags = messages.map((m) => m.message).filter(Boolean);
  return (
    <div className="flex flex-wrap gap-2 mb-5">
      {tags.map((tag, i) => (
        <span
          key={i}
          className="px-4 py-1.5 bg-white border border-gray-200 rounded-full text-sm text-gray-700 font-medium shadow-sm"
        >
          {tag}
        </span>
      ))}
    </div>
  );
};

// ── Main Component ─────────────────────────────────────────────────────────────
export const AIRecommendationResult = ({ conversation }: Props) => {
  const sorted = useMemo(
    () => [...conversation.results].sort((a, b) => a.ranking - b.ranking),
    [conversation.results]
  );
  const navigate = useNavigate();
  const handleGenerate = () => {
    navigate(PATHS.DASHBOARD.SMARTPICKS.url);
};
const [primaryId, setPrimaryId] = useState<string>(sorted[0]?.id ?? "");
const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());
  if (!sorted || sorted.length === 0) {
    return (
      <div className="w-full">
        {/* User tags row */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
            <Icon icon="mdi:account" className="w-5 h-5 text-white" />
          </div>
          <MessageTags messages={conversation.messages} />
        </div>

        {/* AI Label */}
        <div className="flex items-start gap-3 mb-4">
          <div className="w-9 h-9 flex items-center justify-center flex-shrink-0">
            <Icon icon="ph:sparkle-fill" className="w-6 h-6 text-orange-400" />
          </div>
          <p className="text-gray-800 text-base pt-1">
            {conversation.result_label}
          </p>
        </div>

        {/* Empty Card */}
        <div className="ml-12 bg-[#faf5ee] rounded-2xl p-8 text-center">
          <div className="flex flex-col items-center">
            <Icon
              icon="mdi:emoticon-sad-outline"
              className="w-10 h-10 text-gray-400 mb-3"
            />
            <h3 className="text-gray-800 font-semibold text-lg mb-2">
              No recommendations found
            </h3>
            <p className="text-sm text-gray-500 mb-5 max-w-sm">
              We couldn’t find any businesses matching your preferences.
              Try adjusting your vibe, location, or occasion.
            </p>

            <button
              onClick={handleGenerate}
              className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white rounded-full text-sm font-semibold transition-colors shadow-sm"
            >
              <Icon icon="ph:sparkle-fill" className="w-4 h-4" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  const primaryResult = sorted.find((r) => r.id === primaryId) ?? sorted[0];
  const otherResults = sorted.filter((r) => r.id !== primaryId);

  const handleMiniClick = (result: ConversationResult) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(result.id)) {
        next.delete(result.id);
      } else {
        next.add(result.id);
      }
      return next;
    });
  };

  return (
    <div className="w-full">
      {/* User tags row */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-9 h-9 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0 mt-0.5">
          <Icon icon="mdi:account" className="w-5 h-5 text-white" />
        </div>
        <MessageTags messages={conversation.messages} />
      </div>

      {/* AI label */}
      <div className="flex items-start gap-3 mb-4">
        <div className="w-9 h-9 flex items-center justify-center flex-shrink-0">
          <Icon icon="ph:sparkle-fill" className="w-6 h-6 text-orange-400" />
        </div>
        <p className="text-gray-800 text-base pt-1">{conversation.result_label}</p>
      </div>

      {/* Primary card */}
      {primaryResult && (
        <div className="ml-12 mb-4">
          <PrimaryCard result={primaryResult} />
        </div>
      )}

      {/* Expanded secondary cards */}
      {otherResults
        .filter((r) => expandedIds.has(r.id))
        .map((r) => (
          <div key={r.id} className="ml-12 mb-4">
            <PrimaryCard result={r} />
          </div>
        ))}

      {/* Other options strip */}
      {otherResults.length > 0 && (
        <div className="ml-12 mb-6">
          <p className="text-sm text-gray-500 mb-3">Other excellent options:</p>
          <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
            {otherResults.map((r) => (
              <MiniCard
                key={r.id}
                result={r}
                isActive={expandedIds.has(r.id)}
                onClick={() => handleMiniClick(r)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Generate Another button */}
      <div className="ml-12">
        <button onClick={handleGenerate} className="flex items-center gap-2 px-5 py-2.5 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white rounded-full text-sm font-semibold transition-colors shadow-sm">
          <Icon icon="ph:sparkle-fill" className="w-4 h-4" />
          Generate Another
        </button>
      </div>
    </div>
  );
};

export default AIRecommendationResult;