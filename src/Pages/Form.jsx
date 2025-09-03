import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Form = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    subject: "",
    class: "",
    password: "",
  });

  const [message, setMessage] = useState({ text: "", type: "" });

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    const registeredUsers = JSON.parse(localStorage.getItem("users")) || [];

    if (registeredUsers.length === 0) {
      setMessage({
        text: "⚠️ No registered users found. Please register first!",
        type: "error",
      });
      setTimeout(() => navigate("/register"), 2000);
      return;
    }

    const foundUser = registeredUsers.find(
      (user) =>
        user.name === formData.name && user.password === formData.password
    );

    if (foundUser) {
      setMessage({
        text: `✅ Welcome ${foundUser.name}, Quiz Started!`,
        type: "success",
      });

      localStorage.setItem("loggedInUser", JSON.stringify(foundUser));

      setTimeout(() => navigate("/quizapp"), 2000); // Later change to /quiz
    } else {
      setMessage({
        text: "❌ Invalid credentials! Please try again, enter the register password or register first.",
        type: "error",
      });
      setTimeout(() => navigate("/register"), 2000);
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 dark:bg-gray-900 px-4 sm:px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 shadow-2xl rounded-2xl p-6 sm:p-8"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-center text-gray-800 dark:text-white mb-6">
          Start Quiz
        </h2>

        {/* Show Success/Error Message */}
        {message.text && (
          <div
            className={`mb-4 p-3 rounded-lg text-center font-semibold ${
              message.type === "success"
                ? "bg-green-100 text-green-700 border border-green-400"
                : "bg-red-100 text-red-700 border border-red-400"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Name */}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-lg focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:text-white text-sm sm:text-base shadow-sm"
          />
        </div>

        {/* Subject */}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">
            Subject
          </label>
          <input
            type="text"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-lg focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:text-white text-sm sm:text-base shadow-sm"
          />
        </div>

        {/* Class */}
        <div className="mb-4">
          <label className="block text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">
            Class
          </label>
          <input
            type="text"
            name="class"
            autoComplete="new-class"
            value={formData.class}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-lg focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:text-white text-sm sm:text-base shadow-sm"
          />
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block text-gray-700 dark:text-gray-300 mb-2 text-sm sm:text-base">
            Password
          </label>
          <input
            type="password"
            name="password"
            autoComplete="new-password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-3 sm:px-4 py-2 border border-gray-400 dark:border-gray-600 rounded-lg focus:ring focus:ring-blue-400 dark:bg-gray-700 dark:text-white text-sm sm:text-base shadow-sm"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 sm:py-3 rounded-lg transition duration-300 shadow-md text-sm sm:text-base"
        >
          Start Quiz
        </button>
      </form>
    </div>
  );
};

export default Form;
