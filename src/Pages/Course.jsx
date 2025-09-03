import React, { useState, useContext } from "react";
import subjectData from "../Api/Api.json";
import { Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const Course = () => {
  const { darkMode } = useContext(ThemeContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedClass, setSelectedClass] = useState("");
  const [selectedSubject, setSelectedSubject] = useState("");

  const allSubjects = [
    "English",
    "Urdu",
    "Mathematics",
    "Science",
    "Social Studies",
    "Islamic Studies",
    "Computer Science",
    "Physics",
    "Chemistry",
    "Pakistan Studies",
  ];

  const allClasses = subjectData.classes.map((cls) => cls.class);

  const classesToDisplay = subjectData.classes
    .map((classItem) => {
      let filteredSubjects = classItem.subjects;

      if (selectedClass && classItem.class.toString() !== selectedClass) {
        filteredSubjects = [];
      }

      if (selectedSubject) {
        filteredSubjects = filteredSubjects.filter(
          (s) => s.name.toLowerCase() === selectedSubject.toLowerCase()
        );
      }

      if (searchTerm) {
        const lowerSearch = searchTerm.toLowerCase();
        filteredSubjects = filteredSubjects.filter(
          (s) =>
            s.name.toLowerCase().includes(lowerSearch) ||
            classItem.class.toString().includes(lowerSearch)
        );
      }

      return { ...classItem, subjects: filteredSubjects };
    })
    .filter((c) => c.subjects.length > 0);

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-blue-800" : "bg-gray-100 text-gray-900"
      } font-sans`}
    >
      <div className="max-w-7xl mx-auto p-6">
        {/* Header */}
        <h1
          className={`text-4xl md:text-5xl font-extrabold mb-8 text-center drop-shadow-lg ${
            darkMode ? "text-blue-400" : "text-blue-800"
          }`}
        >
          Quiz Dashboard
        </h1>

        {/* Filter Panel */}
        <div className="flex flex-col md:flex-row gap-4 md:gap-6 mb-10">
          {/* Search Input */}
          <div className="relative w-full md:w-1/2">
            <input
              type="text"
              placeholder="Search subject..."
              className={`w-full p-4 rounded-2xl shadow-lg transition duration-300 ${
                darkMode
                  ? "bg-gray-800 text-gray-100 placeholder-gray-400 focus:ring-blue-500"
                  : "bg-white text-gray-900 placeholder-gray-500 focus:ring-blue-700"
              }`}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400">
              🔍
            </span>
          </div>

          {/* Class Dropdown */}
          <select
            className={`p-4 rounded-2xl w-full md:w-1/4 shadow-lg transition duration-300 ${
              darkMode
                ? "bg-gray-800 text-gray-100 focus:ring-blue-500"
                : "bg-white text-gray-900 focus:ring-blue-700"
            }`}
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
          >
            <option value="">All Classes</option>
            {allClasses.map((cls, idx) => (
              <option key={idx} value={cls}>
                Class {cls}
              </option>
            ))}
          </select>

          {/* Subject Dropdown */}
          <select
            className={`p-4 rounded-2xl w-full md:w-1/4 shadow-lg transition duration-300 ${
              darkMode
                ? "bg-gray-800 text-gray-100 focus:ring-blue-500"
                : "bg-white text-gray-900 focus:ring-blue-700"
            }`}
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
          >
            <option value="">All Subjects</option>
            {allSubjects.map((subj, idx) => (
              <option key={idx} value={subj}>
                {subj}
              </option>
            ))}
          </select>
        </div>

        {/* Classes & Subjects */}
        {classesToDisplay.length === 0 ? (
          <p
            className={`text-xl text-center mt-10 ${
              darkMode ? "text-gray-300" : "text-gray-700"
            }`}
          >
            No results found!
          </p>
        ) : (
          classesToDisplay.map((classItem, classIndex) => (
            <div key={classIndex} className="mb-12">
              <h2
                className={`text-3xl md:text-3xl font-bold mb-6 drop-shadow-md text-center md:text-left ${
                  darkMode ? "text-blue-400" : "text-gray-800"
                }`}
              >
                CLASS {classItem.class}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {classItem.subjects.map((subj, subIndex) => (
                  <div
                    key={subIndex}
                    className={`p-5 rounded-2xl shadow-2xl hover:shadow-3xl transition transform duration-300 hover:scale-105 flex flex-col ${
                      darkMode ? "bg-gray-800" : "bg-white"
                    }`}
                    style={{
                      boxShadow: darkMode
                        ? "0 4px 25px rgba(59,130,246,0.7), 0 0 20px rgba(59,130,246,0.4) inset"
                        : "0 4px 15px rgba(0,0,0,0.1)",
                    }}
                  >
                    <img
                      src={subj.image}
                      alt={subj.name}
                      className="w-full h-64 object-cover rounded-xl mb-4 border shadow-inner"
                    />
                    <h3
                      className={`text-2xl md:text-3xl font-semibold mb-2 text-center ${
                        darkMode ? "text-blue-300" : "text-gray-800"
                      }`}
                    >
                      {subj.name}
                    </h3>
                    <p
                      className={`text-sm md:text-base mb-4 text-center flex-1 ${
                        darkMode ? "text-gray-300" : "text-gray-700"
                      }`}
                    >
                      {subj.description}
                    </p>
                    <div className="flex justify-center">
                      {/* 🔗 Pass class & subject in query params */}
                      <Link
                        to={`/form?class=${classItem.class}&subject=${subj.name}`}
                      >
                        <button
                          className={`px-6 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition duration-300 ${
                            darkMode
                              ? "bg-blue-600 hover:bg-blue-700 text-white"
                              : "bg-blue-500 hover:bg-blue-600 text-white"
                          }`}
                        >
                          Take Quiz
                        </button>
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Course;
