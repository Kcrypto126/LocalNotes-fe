import React, { useState } from "react";
import { Icon } from "@iconify/react";
import ListCard from "~/Components/UI/ListCard";
import CardGrid from "~/Components/UI/CardGrid";
import useEngagement from "./useEngagementCard";
import { PATHS } from "~/router/path";
import { useNavigate } from "react-router";
import UiButton from "~/Components/UI/UiButton";
import { useUserStore } from "~/stores/UserStore";
import SelectDropdown from "~/Components/UI/SelectDropdown";
import type { ListItemDAO } from "~/http/list-api/types";

interface DropdownProps {
  label: string;
  value: string;
  icon?: React.ReactNode;
  options?: string[];
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, icon }) => {
  return (
    <div className="flex justify-between items-center space-x-2 px-4 w-40 py-1 bg-white border border-gray-200 rounded-lg text-sm text-gray-700">
      <div className="flex items-center gap-x-2">
        {icon}
        <span>{value}</span>
      </div>
      <Icon icon="lucide:chevron-down" className="w-4 h-4" />
    </div>
  );
};

const MyFavoritesDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useUserStore();
  const id = user?.id;
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [pinnedLoading, setPinnedLoading] = useState<string | null>(null);
  const [favorites, setFavorites] = useState<string[]>(["1", "2", "3"]);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLocation,  setSelectedLocation]  = useState<string>('All');
const [selectedStatus,    setSelectedStatus]    = useState<string>('Published');
const statusOpts   = ['Published', 'Draft', 'Archived'];
const { list, isLoading, error, categories, categoryNames } = useEngagement({ status: selectedStatus });






const filteredList = list?.filter((card:ListItemDAO) => {
  console.log(selectedCategory, card.category)
  return selectedCategory === 'All' || card.category === selectedCategory;
});

  if (isLoading) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-500">Loading favorites...</div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-red-500">Error loading favorites</div>
        </div>
      </div>
    );
  }
  if ( !filteredList || filteredList.length === 0) {
    return (
      <div className="bg-white p-4 pb-8 rounded-xl mt-6">
        <div className="flex items-center justify-center py-20">
          <div className="text-gray-500">No favorites found</div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white p-10 pb-8 rounded-xl mt-6">
      <div className="">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-lg lg:text-[32px]  font-bold text-gray-900 mb-1 madimi-one-regular">
              My Favorites
            </h1>
            <p className="text-gray-600 text-sm lg:text-base max-md:w-4/5">
              All the lists you've created are available here
            </p>
          </div>
          <UiButton
            onClick={() => navigate(PATHS.DASHBOARD.PROFILE.url)}
            className="bg-orange-500 hover:bg-orange-600 text-nowrap rounded-md text-white text-sm lg:text-base px-3 py-1 lg:px-6 lg:py-2 rounded-lg font-medium"
          >
            View All
          </UiButton>
        </div>

        <div className="flex items-center justify-between mb-8 overflow-x-scroll no-scrollbar">
          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Filter by:</span>
            <SelectDropdown
              label="Category"
              value={selectedCategory}
              onChange={setSelectedCategory}
              options={["All", ...categoryNames]}
              icon={<Icon icon="ph:squares-four" className="w-4 h-4" />}
            />

            {/* <SelectDropdown
              label="Location"
              value={selectedLocation}
              onChange={setSelectedLocation}
              options={[""]}
              icon={<Icon icon="ph:map-pin-fill" className="w-4 h-4" />}
            /> */}

            <SelectDropdown
              label="Status"
              value={selectedStatus}
              onChange={setSelectedStatus}
              options={statusOpts}
              icon={<div className="w-4 h-4 rounded-full bg-gray-300" />}
            />
          </div>

          <div className="flex items-center space-x-4">
            <span className="text-sm text-gray-600">Sort by:</span>
            <Dropdown
              label="Sort"
              value="Top Engaged List"
              icon={
                <div className="w-4 h-4 bg-blue-100 rounded flex items-center justify-center">
                  <span className="text-xs">📊</span>
                </div>
              }
            />

            <div className="flex items-center space-x-1 ml-4 border rounded-md border-gray-200">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-3 ${viewMode === "grid" ? "bg-light" : ""}`}
              >
                <Icon icon="ph:kanban-light" className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-3 ${viewMode === "list" ? "bg-light" : ""}`}
              >
                <Icon icon="ph:list-bullets" className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Cards Grid */}
        <CardGrid columns={3} gap={6} viewMode={viewMode}>
          {filteredList?.map((card) => (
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
              location={card.location}
              is_liked={card.is_liked}
              is_saved={card.is_saved}
              account={card.account}
              category={card.category}
              tags={card.items}
              isLoading={pinnedLoading === card.id}
              is_followed={card.account_is_followed}
              personality_color={card.personality_color}
            />
          ))}
        </CardGrid>
      </div>
    </div>
  );
};

export default MyFavoritesDashboard;
