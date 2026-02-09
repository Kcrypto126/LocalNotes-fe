import { Icon } from "@iconify/react";
import { useState, useEffect } from "react";
import { formatDate } from "~/utils/helpers/ui-helpers";

export interface Category {
  id: string;
  name: string;
  metadata: {
    list_count: number;
    updated_at: string;
    pin_text: string;
  };
}

interface SimilarListCardProps extends Category {
  is_pinned?: boolean;
  onPinChange?: (id: string, newPinnedState: boolean) => void;
  onClick?: () => void;
}

const SimilarListCard: React.FC<SimilarListCardProps> = ({
  id,
  name,
  metadata,
  is_pinned = false,
  onPinChange,
  onClick
}) => {
  const [localPinnedState, setLocalPinnedState] = useState(is_pinned);
  const [pinnedLoading, setPinnedLoading] = useState(false);

  useEffect(() => {
    setLocalPinnedState(is_pinned);
  }, [is_pinned]);

  const togglePin = async () => {
    if (pinnedLoading) return;

    const newPinnedState = !localPinnedState;
    setPinnedLoading(true);
    setLocalPinnedState(newPinnedState);

    try {
      // API call goes here if needed
      onPinChange?.(id, newPinnedState);
    } catch (error) {
      console.error("Failed to toggle pin:", error);
      setLocalPinnedState(localPinnedState);
    } finally {
      setPinnedLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 hover:shadow-lg transition-shadow" onClick={() => onClick}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center">
            <Icon icon="ph:folders" className="w-8 h-8 text-blue-600" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-gray-900">{name} List</h3>
            <p className="text-sm text-gray-500">
              Updated {formatDate(metadata.updated_at)}
            </p>
          </div>
        </div>

        {/* <button
          onClick={togglePin}
          disabled={pinnedLoading}
          className={`transition-colors ${
            localPinnedState
              ? "text-orange-500 hover:text-orange-600"
              : "text-gray-400 hover:text-orange-500"
          } disabled:opacity-50`}
        >
          <Icon
            icon={localPinnedState ? "ph:push-pin-fill" : "ph:push-pin"}
            className="w-5 h-5"
          />
        </button> */}
      </div>

      <div className="mb-4 text-sm text-gray-600">
        {metadata.pin_text}
      </div>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{metadata.list_count} list{metadata.list_count !== 1 ? "s" : ""}</span>
      </div>
    </div>
  );
};

export default SimilarListCard;
