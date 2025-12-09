import type { ActivityItemDAO } from "~/http/home-api/type";
interface ActivityItemProps {
  activity: ActivityItemDAO;
  onListClick?: (listUrl: string, listName: string) => void;
}

const ActivityItemComponent: React.FC<ActivityItemProps> = ({ 
  activity, 
  onListClick 
}) => {
  const handleListClick = (e: React.MouseEvent) => {
    e.preventDefault();
    // if (activity.listUrl && onListClick) {
    //   onListClick(activity.listUrl, activity.listName);
    // }
  };

  return (
    <div className="flex items-center justify-between py-4 hover:bg-gray-50 transition-colors duration-200">
      <div className="flex items-center space-x-4">
        <div 
          className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold text-lg bg-primary"
          // style={{ backgroundColor: activity.avatarColor}}
        >
          {activity.account.name.charAt(0)}
        </div>
        <div className="flex ">
          <div className="flex flex-col space-x-2">
            <span className="font-semibold text-gray-900 text-lg">
              {activity.account.name}
            </span>
            <span className="flex items-center gap-x-1" >
              <span className="text-gray-600">
              {activity.action}
            </span>
            <button
              onClick={handleListClick}
              className="text-blue-400 hover:text-blue-800 underline font-medium transition-colors duration-200"
            >
              {activity.data.name}
            </button>
            </span>
          </div>
        </div>
      </div>
      
      {/* Timestamp */}
      <div className="text-gray-500 text-sm whitespace-nowrap">
        {}
      </div>
    </div>
  );
};

export default ActivityItemComponent;