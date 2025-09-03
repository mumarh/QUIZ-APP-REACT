import React, { useContext } from "react";
import { ExclamationCircleIcon, ArrowLeftIcon } from "@heroicons/react/24/outline";
import { ThemeContext } from "../context/ThemeContext"; // Optional: if using theme toggle
import { Link } from "react-router-dom";

const ErrorPage = () => {
  const { darkMode } = useContext(ThemeContext); // optional for theme

  return (
    <div
      className={`flex flex-col items-center justify-center min-h-screen px-6 ${
        darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-900"
      }`}
    >
      <ExclamationCircleIcon
        className={`w-24 h-24 mb-6 ${
          darkMode ? "text-red-500" : "text-red-600"
        }`}
      />
      <h1 className="text-5xl font-extrabold mb-4">404</h1>
      <p className="text-xl md:text-2xl mb-6 text-center">
        Oops! The page you are looking for does not exist.
      </p>
      <Link to="/">
        <button
          className={`flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:shadow-xl transition duration-300`}
        >
          <ArrowLeftIcon className="w-5 h-5 mr-2" />
          Go Back Home
        </button>
      </Link>
    </div>
  );
};

export default ErrorPage;
