import React, { useState } from "react";
import EngagementCard from "./EngagementCard";
import type { EngagementCardProps } from "./EngagementCard";
import { useGetCreators, useTopList, useGetBusiness } from "./useEngagement";
import { useUserStore } from "~/stores/UserStore";
import EngagedCreator from "./EngagedCreator";
import ListCard from "~/Components/UI/ListCard";

interface MostEngagedSectionProps {
  // Props can be added here
}

const MostEngaged: React.FC<MostEngagedSectionProps> = () => {
  const [activeTab, setActiveTab] = useState<
    "creators" | "lists" | "businesses"
  >("creators");
  const { user } = useUserStore();
  const account_type = user?.account_type;
  const { topCreators, isLoading, error } = useGetCreators(account_type || "");
  const {topBusiness, businessLoading, businessError}= useGetBusiness("Business")
  const { topLists, topLoading, topError } = useTopList();
  if (topCreators) {
    console.log("Top Creators:", topCreators);
  }


  const renderLoading = () => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-200 rounded-lg p-6 h-40"></div>
        </div>
      ))}
    </div>
  );

  const renderError = () => (
    <div className="text-center py-8">
      <div className="text-red-500 text-lg mb-2">⚠️ Failed to load data</div>
      <p className="text-gray-600 mb-4">
        {error?.message || "Something went wrong while fetching the data."}
      </p>
      <button
        onClick={() => window.location.reload()}
        className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors"
      >
        Try Again
      </button>
    </div>
  );

  const renderEmptyState = () => (
    <div className="text-center py-8">
      <div className="text-gray-400 text-lg mb-2">📭 No data available</div>
      <p className="text-gray-600">
        There are no {activeTab} to display at the moment.
      </p>
    </div>
  );

  const renderCreatorsContent = () => {
    if (isLoading) {
      return renderLoading();
    }

    if (error) {
      return renderError();
    }

    if (!topCreators || topCreators.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-h-[380px] px-3 overflow-y-scroll py-3 no-scrollbar">
        {topCreators.map((card) => (
          <EngagedCreator
            key={card.id}
            id={card.id}
            name={card.name}
            followers={card.followers_count}
            is_followed={card.is_followed}
            avatar={card.profile_image}
          />
        ))}
      </div>
    );
  };
  const renderListContent = () => {
    if (topLoading) {
      return renderLoading();
    }

    if (topError) {
      return renderError();
    }

    if (!topCreators || topCreators.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2 max-h-[380px] px-3 overflow-y-scroll">
        {topLists?.map((card) => (
          <ListCard
            key={card.id}
            title={card.name}
            id={card.id}
            published_at={card.created_at}
            description={card.notes}
            reactions={card.likes}
            saves={card.saves}
            shares={card.shared_with.length}
            is_pinned={card.isPinned}
            is_liked={card.is_liked}
            is_saved={card.is_saved}
            account={card.account}
            is_followed={card.account_is_followed}
            location={card.location}
            category={card.category}
            tags={card.items}
            personality_color={card.personality_color}
          />
        ))}
      </div>
    );
  };
  const renderBusinessContent = () => {
    if (businessLoading) {
      return renderLoading();
    }

    if (businessError) {
      return renderError();
    }

    if (!topBusiness || topBusiness.length === 0) {
      return renderEmptyState();
    }

    return (
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-h-[380px] px-3 overflow-y-scroll">
        {topBusiness.map((card) => (
          <EngagedCreator
            key={card.id}
            id={card.id}
            name={card.name}
            followers={card.followers_count}
            is_followed={card.is_followed}
            avatar={card.profile_image}
          />
        ))}
      </div>
    );
  };

  const renderContent = () => {
    switch (activeTab) {
      case "creators":
        return renderCreatorsContent();
      case "lists":
        return (
          <div>
            {isLoading ? (
              renderLoading()
            ) : (
              renderListContent()
            )}
          </div>
        );
      case "businesses":
        return (
          <div>
            {isLoading ? (
              renderLoading()
            ) : (
              renderBusinessContent()
            )}
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-8 mt-5 bg-white rounded-2xl">
      <h2 className="font-bold text-2xl mb-4 madimi-one-regular">Most Engaged</h2>

      <div className="flex gap-2 mb-6">
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === "creators"
              ? "bg-primary text-white"
              : "text-gray-400 border border-gray-300 hover:bg-gray-50"
          }`}
          onClick={() => setActiveTab("creators")}
          disabled={isLoading}
        >
          Creators {isLoading && activeTab === "creators" && "..."}
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === "lists"
              ? "bg-primary text-white"
              : "text-gray-400 border border-gray-300 hover:bg-gray-50"
          }`}
          onClick={() => setActiveTab("lists")}
          disabled={isLoading}
        >
          Lists
        </button>
        <button
          className={`px-4 py-2 rounded-lg font-medium transition-colors ${
            activeTab === "businesses"
              ? "bg-primary text-white"
              : "text-gray-400 border border-gray-300 hover:bg-gray-50"
          }`}
          onClick={() => setActiveTab("businesses")}
          disabled={isLoading}
        >
          Businesses
        </button>
      </div>

      {renderContent()}
    </div>
  );
};

export default MostEngaged;
