import React, { useContext, useState, useEffect } from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  SunIcon,
  MoonIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/solid";
import { ThemeContext } from "../context/ThemeContext";

const Header = () => {
  const { darkMode, toggleTheme } = useContext(ThemeContext);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Scroll to top when route changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setMobileMenuOpen(false); // Close mobile menu on route change
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Quiz App", path: "/quizapp" },
    { name: "Contact", path: "/contact" },
    { name: "Login", path: "/login" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        darkMode
          ? "bg-gray-900 text-blue-800 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
          : "bg-white text-gray-900 shadow-lg"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Academy Name */}
        <div className="text-2xl md:text-3xl font-extrabold text-blue-500">
          My Academy
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-0.3">
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                `text-l font-semibold px-3 py-2 rounded-md transition-all duration-300 ${
                  isActive
                    ? "bg-blue-500 text-white shadow-md"
                    : "hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-gray-700 dark:hover:text-blue-300"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dark/Light Toggle Button */}
          <button
            onClick={toggleTheme}
            className={`ml-2 flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 hover:scale-105`}
          >
            {darkMode ? (
              <>
                <SunIcon className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-medium">Light Mode</span>
              </>
            ) : (
              <>
                <MoonIcon className="h-5 w-5 text-gray-800" />
                <span className="text-sm font-medium">Dark Mode</span>
              </>
            )}
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-md hover:bg-gray-300 dark:hover:bg-gray-700 transition"
          >
            {mobileMenuOpen ? (
              <XMarkIcon className="h-6 w-6" />
            ) : (
              <Bars3Icon className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className={`md:hidden px-6 pb-4 flex flex-col gap-2`}>
          {navLinks.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              className={({ isActive }) =>
                `text-md font-semibold px-3 py-2 rounded-md transition-all duration-300 ${
                  isActive
                    ? "bg-blue-500 text-white shadow-md"
                    : "hover:bg-blue-100 hover:text-blue-700 dark:hover:bg-gray-700 dark:hover:text-blue-300"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          {/* Dark/Light Toggle Button */}
          <button
            onClick={toggleTheme}
            className="mt-2 flex items-center gap-2 px-3 py-2 rounded-md transition-all duration-300 border border-gray-300 dark:border-gray-700 hover:bg-gray-200 dark:hover:bg-gray-700 hover:scale-105 self-start"
          >
            {darkMode ? (
              <>
                <SunIcon className="h-5 w-5 text-yellow-400" />
                <span className="text-sm font-medium">Light Mode</span>
              </>
            ) : (
              <>
                <MoonIcon className="h-5 w-5 text-gray-800" />
                <span className="text-sm font-medium">Dark Mode</span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  );
};

export default Header;
