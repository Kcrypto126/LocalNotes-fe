import { Icon } from "@iconify/react";
import { useState } from "react";
import useTrending from "./useTrending";
import CardGrid from "~/Components/UI/CardGrid";
import ListCard from "~/Components/UI/ListCard";

const TrendingLists = () => {
  const { trendingLists, isLoading, error } = useTrending();
  let length = 0;
  if (trendingLists){
    length= trendingLists.length
  }else{
    length = 0
  }
  return (
    <div className="">
      <div className="flex items-center gap-2 bg-white py-2 pl-1 rounded-md madimi-one-regular">
        <h2 className="text-2xl text-gray-900">Trending Lists</h2>
        <span className="px-2 py-1 bg-gray-200 rounded-full text-sm text-gray-600">
          ({length})
        </span>
      </div>
      {isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
            <p className="text-gray-500">Loading Lists...</p>
          </div>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="flex items-center justify-center py-20">
          <div className="flex flex-col items-center gap-3">
            <Icon icon="mdi:alert-circle" className="w-16 h-16 text-red-500" />
            <p className="text-red-500 font-medium">Error loading Lists</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
            >
              Retry
            </button>
          </div>
        </div>
      )}
      {!isLoading &&
        !error &&
        (!trendingLists || trendingLists.length === 0) && (
          <div className="flex items-center justify-center py-20">
            <div className="flex flex-col items-center gap-3">
              <Icon icon="ph:folder-open" className="w-16 h-16 text-gray-300" />
              <p className="text-gray-500 font-medium">No Lists found</p>
              <p className="text-gray-400 text-sm">
                Create your first list to get started
              </p>
            </div>
          </div>
        )}

      {!isLoading && !error && trendingLists && trendingLists.length > 0 && (
        <section className="w-full">
          <div className="flex items-center justify-between mb-6">
            <button className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900">
              <span>All List ({trendingLists.length})</span>
              <Icon icon="ph:caret-down" className="w-4 h-4" />
            </button>
          </div>
          <div className="w-full">
            <CardGrid columns={3} gap={4}>
              {trendingLists.map((card) => (
                <ListCard
                  key={card.id}
                  title={card.name}
                  id={card.id}
                  published_at={card.published_at}
                  description={card.notes}
                  reactions={card.likes}
                  saves={card.saves}
                  shares={card.shared_with.length}
                  is_pinned={card.isPinned}
                  is_liked={card.is_liked}
                  is_saved={card.is_saved}
                  account={card.account}
                  is_followed={card.account_is_followed}
                  // onToggleFavorite={toggleFavorite}
                  location={card.location}
                  category={card.category}
                  tags={card.items}
                  personality_color={card.personality_color}
                />
              ))}
            </CardGrid>
          </div>
        </section>
      )}
    </div>
  );
};

export default TrendingLists;
