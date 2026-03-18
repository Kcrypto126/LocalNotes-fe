import React from "react";

const LoadingState = ({title}: {title:string}) => {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        <p className="text-gray-500">{title}</p>
      </div>
    </div>
  );
};

export default LoadingState;
