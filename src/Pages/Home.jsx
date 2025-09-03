import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  AcademicCapIcon,
  BookOpenIcon,
  GlobeAltIcon,
} from "@heroicons/react/24/solid";
import {NavLink} from "react-router-dom"

const Home = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`${
        darkMode
          ? "bg-gray-900 text-gray-200"
          : "bg-gray-50 text-gray-900"
      } min-h-screen`}
    >
      {/* Hero Section */}
      <section className="relative flex flex-col md:flex-row items-center max-w-7xl mx-auto px-6 py-20 gap-12">
        {/* Text */}
        <div className="flex-1">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Welcome to{" "}
            <span className="text-blue-600 dark:text-blue-400">
              Our Academy
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-8 text-gray-600 dark:text-gray-300">
            Empowering students with knowledge and skills to achieve academic
            excellence and prepare for a bright future. Explore our
            quizzes, and learning resources designed just for you.
          </p>
          <NavLink to={"/quizapp"}>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-full shadow-lg transition duration-300 font-semibold">
            Get Started
          </button>
          </NavLink>
        </div>

        {/* Hero Image */}
        <div className="flex-1 relative">
          <img
            src="/study.jpg"
            alt="Academy illustration"
            className="rounded-2xl shadow-2xl w-full object-cover"
          />
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-blue-600/20 to-transparent" />
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div
          className={`flex flex-col items-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <AcademicCapIcon className="w-16 h-16 text-blue-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Expert Faculty</h3>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Learn from experienced educators and industry experts who guide you
            to success.
          </p>
        </div>

        <div
          className={`flex flex-col items-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <BookOpenIcon className="w-16 h-16 text-blue-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Interactive Courses</h3>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Engage with interactive lessons, quizzes, and practical exercises
            for better learning.
          </p>
        </div>

        <div
          className={`flex flex-col items-center p-8 rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <GlobeAltIcon className="w-16 h-16 text-blue-500 mb-4" />
          <h3 className="text-2xl font-semibold mb-3">Global Reach</h3>
          <p className="text-center text-gray-600 dark:text-gray-300">
            Access courses and resources anytime, anywhere, and join a global
            learning community.
          </p>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-blue-600 py-20 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Start Your Learning Journey Today!
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Join our academy and unlock your full potential with our expert
             interactive quizzes.
          </p>
          <NavLink to={"/contact"}>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition duration-300">
            Contact Us
          </button>
          </NavLink>
        </div>
      </section>
    </div>
  );
};

export default Home;
