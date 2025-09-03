import React, { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  AcademicCapIcon,
  LightBulbIcon,
  GlobeAltIcon,
  UsersIcon,
  DevicePhoneMobileIcon,
  BookOpenIcon,
  TrophyIcon,
} from "@heroicons/react/24/solid";

const About = () => {
  const { darkMode } = useContext(ThemeContext);

  return (
    <div
      className={`min-h-screen px-6 py-16 ${
        darkMode ? "bg-gray-900 text-gray-200" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 mb-16">
        {/* Icon / Image */}
        <div className="flex-shrink-0">
          <AcademicCapIcon
            className={`w-32 h-32 ${
              darkMode ? "text-blue-400" : "text-blue-600"
            }`}
          />
        </div>

        {/* About Content */}
        <div className="flex-1">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6">
            About Our Academy
          </h1>
          <p className="text-lg md:text-xl leading-relaxed mb-4">
            Welcome to{" "}
            <span className="font-semibold text-blue-500">Our Academy</span>! We
            are dedicated to providing high-quality education and innovative
            learning experiences for students of all ages. Our mission is to
            empower learners with knowledge, skills, and confidence to excel in
            their academic and professional journeys.
          </p>
          <p className="text-lg md:text-xl leading-relaxed">
            Our academy offers a wide range of courses in subjects like
            Mathematics, Science, Languages, Computer Science, and more. We
            combine modern teaching methods with practical applications to
            ensure every student achieves their full potential.
          </p>
        </div>
      </div>

      {/* Mission, Vision, Values */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 mb-16">
        <div
          className={`p-6 rounded-2xl shadow-lg flex flex-col items-center text-center ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <LightBulbIcon className="w-12 h-12 text-yellow-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
          <p>
            To ignite curiosity and inspire lifelong learning by providing
            accessible and innovative education.
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg flex flex-col items-center text-center ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <GlobeAltIcon className="w-12 h-12 text-green-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
          <p>
            To be a global leader in education, empowering students to create
            positive change in the world.
          </p>
        </div>

        <div
          className={`p-6 rounded-2xl shadow-lg flex flex-col items-center text-center ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <UsersIcon className="w-12 h-12 text-purple-500 mb-4" />
          <h3 className="text-xl font-semibold mb-2">Our Values</h3>
          <p>
            Integrity, innovation, inclusivity, and excellence in every aspect
            of learning and teaching.
          </p>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-10">Why Choose Us?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div
            className={`p-6 rounded-xl shadow-md flex items-start gap-4 ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <BookOpenIcon className="w-10 h-10 text-blue-500" />
            <div>
              <h4 className="font-semibold text-lg mb-1">Expert Teachers</h4>
              <p>Learn from highly qualified and experienced educators.</p>
            </div>
          </div>

          <div
            className={`p-6 rounded-xl shadow-md flex items-start gap-4 ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <DevicePhoneMobileIcon className="w-10 h-10 text-pink-500" />
            <div>
              <h4 className="font-semibold text-lg mb-1">Modern Learning</h4>
              <p>
                Interactive digital tools and flexible online/offline courses.
              </p>
            </div>
          </div>

          <div
            className={`p-6 rounded-xl shadow-md flex items-start gap-4 ${
              darkMode ? "bg-gray-800" : "bg-white"
            }`}
          >
            <TrophyIcon className="w-10 h-10 text-yellow-500" />
            <div>
              <h4 className="font-semibold text-lg mb-1">Proven Results</h4>
              <p>
                Consistently helping students achieve academic excellence and
                success.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
