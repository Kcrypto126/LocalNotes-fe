import { useGetPreviousConversations } from "./useSmartPicks";
import { formatDate } from "~/utils/helpers/ui-helpers";
import { useParams, useNavigate } from "react-router";
import { PATHS } from "~/router/path";

const PreviousConversationsSection = () => {
  const h = useGetPreviousConversations();
  const navigate = useNavigate();

  const handleConversationClick = (id: string) => {
    navigate(`/dashboard/smart-pick/${id}`);
  };
  const { id } = useParams<{ id: string }>();
  // Loading State
  if (h.previousConvoLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-center py-12">
          <div className="flex flex-col items-center gap-3">
            <div className="relative">
              <div className="h-12 w-12 rounded-full border-2 border-gray-200 border-t-[#E76E04] animate-spin" />
            </div>
            <p className="text-sm text-gray-500">Loading conversations...</p>
          </div>
        </div>

        {/* Skeleton Loaders */}
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="animate-pulse">
              <div className="h-4 w-24 bg-gray-200 rounded mb-2" />
              <div className="space-y-1">
                <div className="h-9 w-full bg-gray-200 rounded-lg" />
                <div className="h-9 w-full bg-gray-200 rounded-lg" />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Error State
  if (h.previousConvoError) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="rounded-full bg-red-50 p-3 mb-4"></div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          Unable to load conversations
        </h3>
        <p className="text-sm text-gray-500 mb-6 max-w-sm">
          {h.previousConvoError.message ||
            "There was an error loading your previous conversations."}
        </p>
        <button
          onClick={() => window.location.reload()}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Empty State
  if (!h.previousConversation?.data?.length) {
    return (
      <div className="flex flex-col items-center justify-center py-12 px-4 text-center">
        <div className="rounded-full bg-blue-50 p-3 mb-4"></div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          No conversations yet
        </h3>
        <p className="text-sm text-gray-500 max-w-sm">
          Start a new conversation to see your history here.
        </p>
      </div>
    );
  }

  // Success State - Render Conversations
  return (
    <div>
      <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3 px-3 pt-2">
        PREVIOUS PICKS
      </h3>
      <div className="space-y-3">
        {h?.previousConversation?.data?.map((group, idx) => (
          <div key={`${group.created_at}-${idx}`} className="mb-3">
            <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2 px-3">
              {formatDate(group.created_at)}
            </h4>
            <div className="space-y-1 mx-2">
              <div
                onClick={() => handleConversationClick(group.id)}
                className={`w-full text-left px-4 py-3 text-sm transition-all duration-200 flex items-center justify-between group rounded-lg ${
                  id === group.id
                    ? "bg-orange-50 text-orange-600 font-medium"
                    : "text-gray-700 hover:bg-gray-50"
                }`}
              >
                <span className="truncate">{group.label}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PreviousConversationsSection;
