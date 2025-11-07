const LoadingOverlay = ({text, subText}:{text:string; subText:string}) => {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-8 flex flex-col items-center gap-4 max-w-sm">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-orange-500"></div>
          <p className="text-lg font-semibold text-gray-900">{text}</p>
          <p className="text-sm text-gray-600 text-center">
            {subText}
          </p>
        </div>
      </div>
    );
  };
export default LoadingOverlay