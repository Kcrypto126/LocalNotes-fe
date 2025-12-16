// StepIndicator.tsx
import React from "react";

interface StepIndicatorProps {
  currentStep: number;
  direction?: "horizontal" | "vertical";
}

const StepIndicator: React.FC<StepIndicatorProps> = ({
  currentStep,
  direction = "horizontal",
}) => {
  if (direction === "horizontal") {
    return (
      <div className="flex flex-col gap-y-3">
        <div className="flex items-center justify-center w-1/3 mx-auto">
        <div
          className={`w-10 h-8 flex items-center justify-center rounded-full font-medium ${
            currentStep >= 1
              ? "bg-orange-500 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          1
        </div>

        <div
          className={`h-3 w-full border-t-4 border-dashed mt-3
            ${currentStep === 2 ? "border-orange-500" : "border-gray-400"}
    `}
        ></div>

        <div
          className={`w-10 h-8 flex items-center justify-center rounded-full font-medium ${
            currentStep >= 2
              ? "bg-orange-500 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          2
        </div>
      </div>
      <div className="flex items-start justify-between w-1/3 mx-auto">
          <div className="mt-2 text-left -ml-8">
            <h3 className="font-semibold">Name and Category</h3>
          </div>
          <div className="mt-2 text-left -mr-3">
            <h3 className="font-semibold">Publish</h3>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col">
      {/* Step 1 */}
      <div className="flex items-start gap-4">
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full font-medium ${
            currentStep >= 1
              ? "bg-orange-500 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          1
        </div>
        <div>
          <h3 className="font-semibold">Start a list</h3>
          <p className="text-sm text-gray-500 ">
            You can quickly create your list here
          </p>
        </div>
      </div>

      {/* Vertical dotted line */}
      <div
        className={`w-3 h-18 border-l-4 border-dashed ml-4 mb-1 -mt-2
            ${currentStep === 2 ? "border-orange-500" : "border-gray-400"}
    `}
      ></div>

      {/* Step 2 */}
      <div className="flex items-start gap-4">
        <div
          className={`w-8 h-8 flex items-center justify-center rounded-full font-medium ${
            currentStep >= 2
              ? "bg-orange-500 text-white"
              : "bg-gray-300 text-gray-600"
          }`}
        >
          2
        </div>
        <div>
          <h3 className="font-semibold">Socialize your notes</h3>
          <p className="text-sm text-gray-500 w-9/12">
            Share your notes with your friends or the world.
          </p>
        </div>
      </div>
    </div>
  );
};

export default StepIndicator;
