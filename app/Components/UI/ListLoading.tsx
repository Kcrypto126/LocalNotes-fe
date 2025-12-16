  import React from "react";
  
  const ListLoading = () => (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
      {[...Array(4)].map((_, index) => (
        <div key={index} className="animate-pulse">
          <div className="bg-gray-200 rounded-lg p-6 h-40"></div>
        </div>
      ))}
    </div>
  );

  export default ListLoading