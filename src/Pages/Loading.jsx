import React from "react";
import { AiOutlineLoading3Quarters } from "react-icons/ai";

const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900">
      <div className="flex flex-col items-center">
        {/* Spinner Icon */}
        <AiOutlineLoading3Quarters className="w-16 h-16 text-blue-500 animate-spin" />
        {/* Loading Text */}
        <p className="mt-4 text-white text-lg font-semibold">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
