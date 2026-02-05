import { Icon } from "@iconify/react";

interface CardProps {
  id: string;
  title: string;
  published_at: string;
  description: string;
  reactions: number;
  saves: number;
  shares: number;
  location: {
    city?: string;
    country: string;
  };
  category: string;
  is_pinned?: boolean;
  is_saved: boolean;
  is_liked: boolean;
  account: {
    id: string;
    name: string;
    profile_image: string | null;
  };
  is_followed: boolean;
}

const LandingListCard = ({
  id,
  title,
  published_at,
  description,
  reactions,
  saves,
  shares,
  location,
  category,
  is_pinned = false,
  is_liked,
  is_saved,
  is_followed,
  account,
}:CardProps) => {
  return (
    <div className="bg-white rounded-xl h-fit max-h-[350px] lg:max-h-[300px] p-6 shadow-sm border border-gray-100 grid grid-rows-[1fr_1.3fr_0.2fr]">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-start space-x-3">
          <div>
            <div className="flex gap-x-4 items-center text-gray-500 text-sm">
              <div>
                {account.profile_image === null ? (
                  <div className="bg-blue-500 text-white text-2xl rounded-full px-4 py-2">
                    {account.name.charAt(0)}
                  </div>
                ) : (
                  <img
                    src={account.profile_image}
                    alt={account.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                )}
              </div>
              <div className="flex justify-start flex-col gap-y-2">
                <div>
                  <span className="text-lg text-black font-bold">
                    {account.name}
                  </span>
                </div>
                <span className="font-semibold text-sm text-gray-400">
                  {published_at}
                </span>
              </div>
            </div>
            <h3 className="font-bold text-gray-900 mt-4 text-xl">{title}</h3>
          </div>
        </div>
        <button
          className={`px-4 py-1.5 flex items-center gap-x-3 text-sm transition-colors duration-200 ${
            is_followed ? "bg-white text-green-500" : "text-gray-500"
          }`}
        >
          {is_followed ? null : (
            <Icon icon="ic:twotone-plus" className="text-gray-500" />
          )}
          {is_followed ? "Following" : "Follow"}
        </button>
      </div>

      <div className="">
        <div className="mb-2">
          <div
            className="w-full h-fit text-gray-600 text-sm mb-2 max-h-[45px] overflow-hidden text-ellipsis line-clamp-1"
            dangerouslySetInnerHTML={{ __html: description }}
          />
          <button className="text-blue-500 hover:underline text-sm">
            See more...
          </button>
        </div>

        {/* Stats */}
        <div className="border-b border-gray-200 w-full mb-2"></div>
        <div className="flex items-center space-x-6 mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1">
              {is_liked ? (
                <span className="flex items-center">
                  <Icon
                    icon="ph:thumbs-up-fill"
                    className="text-blue-500 w-4 h-4"
                  />
                  <Icon
                    icon="mdi:heart"
                    width="16"
                    height="16"
                    style={{ color: "#FF5454" }}
                    className="-ml-2"
                  />
                </span>
              ) : (
                <span className="flex items-center">
                  <Icon
                    icon="ph:thumbs-up-light"
                    className="text-gray-400 w-4 h-4"
                  />
                  <Icon
                    icon="mdi:heart-outline"
                    width="16"
                    height="16"
                    style={{ color: "#999" }}
                    className="-ml-2"
                  />
                </span>
              )}
            </button>
            <span>
              {reactions} reaction{reactions !== 1 ? "s" : ""}
            </span>
          </div>

          {/* Save button and save count */}
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1">
              {is_saved ? (
                <Icon
                  icon="ph:bookmark-fill"
                  className="w-4 h-4 text-blue-500"
                />
              ) : (
                <Icon
                  icon="ph:bookmark-light"
                  className="w-4 h-4 text-gray-400"
                />
              )}
            </button>
            <span>{saves} saved</span>
          </div>

          {/* Share count */}
          <div className="ml-auto">
            <span>
              {shares} share{shares !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-2">
        <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
          <Icon icon="ph:map-pin-fill" className="w-4 h-4 mr-1" />
          {location.country}
        </span>
        {category && (
          <span className="px-2 py-0.5 rounded text-xs text-gray-500 bg-gray-200 flex items-center">
            {category}
          </span>
        )}
      </div>
    </div>
  );
};

export default LandingListCard;