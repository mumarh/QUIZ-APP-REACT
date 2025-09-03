import React, { useState, useContext } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ThemeContext } from "../context/ThemeContext";

const Login = () => {
  const { darkMode } = useContext(ThemeContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      setMessage(`Welcome ${user.name}! Redirecting...`);
      setTimeout(() => navigate("/"), 1000);
    } else {
      setMessage("Invalid email or password!");
    }
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center px-4 sm:px-6 ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"
      }`}
    >
      <div
        className={`p-6 sm:p-8 rounded-2xl w-full max-w-md transition-all duration-300
          ${darkMode
            ? "bg-gray-800 border border-gray-700 shadow-[0_4px_15px_rgba(0,0,0,0.6)]"
            : "bg-white border border-gray-300 shadow-[0_4px_15px_rgba(0,0,0,0.1)]"}`}
      >
        <h2 className="text-xl sm:text-2xl font-bold mb-6 text-center">Login</h2>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            autoComplete="new-email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={`p-3 sm:p-4 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode
                ? "bg-gray-700 border border-gray-600 placeholder-gray-400"
                : "bg-gray-50 border border-gray-300 placeholder-gray-500"
            }`}
          />
          <input
            type="password"
            placeholder="Password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={`p-3 sm:p-4 rounded-lg text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              darkMode
                ? "bg-gray-700 border border-gray-600 placeholder-gray-400"
                : "bg-gray-50 border border-gray-300 placeholder-gray-500"
            }`}
          />
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white py-3 sm:py-3.5 rounded-lg font-semibold transition text-sm sm:text-base"
          >
            Login
          </button>
        </form>

        {message && (
          <p
            className={`text-center mt-4 text-sm sm:text-base ${
              message.startsWith("Welcome") ? "text-green-400" : "text-red-400"
            }`}
          >
            {message}
          </p>
        )}

        <p className="text-center mt-6 text-xs sm:text-sm">
          Don’t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-500 hover:underline font-semibold"
          >
            Register here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
