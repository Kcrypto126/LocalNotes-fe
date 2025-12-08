import { Icon } from "@iconify/react";

const CreatorCard = ({
  bgColor,
  name,
  verified,
  description,
  followers_count,
  people,
}: any) => {
  const letter = name.charAt(0)
  return (
    <div className="flex items-start gap-4 p-4 bg-white rounded-lg hover:bg-gray-50 transition-colors">
      <div
        className={`w-16 h-16 ${bgColor} rounded-full flex items-center justify-center flex-shrink-0`}
      >
        <span className="text-3xl font-bold text-white">{letter}</span>
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1 mb-1">
          <h4 className="font-semibold text-gray-900">{name}</h4>
          {verified && (
            <Icon icon="mdi:check-decagram" className="w-4 h-4 text-blue-500" />
          )}
        </div>
        <p className="text-sm text-gray-600 mb-2 line-clamp-2">{description}</p>
        <div className="flex items-center gap-1 text-sm text-gray-600">
          <Icon icon="ph:user-fill" className="w-4 h-4" />
          <span>
            {people?.join(", ")} and {followers_count} others follows
          </span>
        </div>
      </div>
    </div>
  );
};
export default CreatorCard;
