import React, { useContext } from "react";
import {
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  NewspaperIcon,
  HomeIcon,
  InformationCircleIcon,
  BookOpenIcon,
  PhoneArrowUpRightIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";
import { ThemeContext } from "../context/ThemeContext";
import { Link } from "react-router-dom";

const Footer = () => {
  const { darkMode } = useContext(ThemeContext);

  const quickLinks = [
    { name: "Home", path: "/", icon: <HomeIcon className="w-4 h-4 mr-2" /> },
    { name: "About", path: "/about", icon: <InformationCircleIcon className="w-4 h-4 mr-2" /> },
    { name: "Quiz App", path: "/quizapp", icon: <BookOpenIcon className="w-4 h-4 mr-2" /> },
    { name: "Contact", path: "/contact", icon: <PhoneArrowUpRightIcon className="w-4 h-4 mr-2" /> },
    { name: "Login", path: "/login", icon: <ArrowRightOnRectangleIcon className="w-4 h-4 mr-2" /> },
  ];

  return (
    <footer
      className={`relative ${
        darkMode
          ? "bg-gray-900 text-gray-200 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
          : "bg-gray-100 text-gray-800 shadow-[0_4px_15px_rgba(0,0,0,0.4)]"
      } py-10 transition-colors`}
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
        {/* Academy Info */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-2">My Academy</h2>
          <p className="text-sm mb-2 italic">“Empowering minds, shaping futures”</p>
          <p className="text-sm mb-4">
            We provide quality education and training to help students reach their full potential.
          </p>
          <p className="mb-2 flex items-center">
            <MapPinIcon className="w-5 h-5 mr-2" />
            123 Learning Street, City, Country
          </p>
          <p className="mb-2 flex items-center">
            <PhoneIcon className="w-5 h-5 mr-2" />
            +123 456 7890
          </p>
          <p className="mb-2 flex items-center">
            <EnvelopeIcon className="w-5 h-5 mr-2" />
            info@academy.com
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Quick Links</h2>
          <ul className="space-y-2">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <Link
                  to={link.path}
                  className="flex items-center hover:text-blue-500 transition"
                >
                  {link.icon}
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* News & Updates */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-4">Latest News</h2>
          <ul className="space-y-2">
            {[
              "New courses available!",
              "Upcoming webinar on AI",
              "Scholarship program announced",
            ].map((news, idx) => (
              <li
                key={idx}
                className="flex items-center hover:text-blue-500 transition cursor-pointer"
              >
                <NewspaperIcon className="w-5 h-5 mr-2" />
                {news}
              </li>
            ))}
          </ul>
        </div>

        {/* Extra Right Side Info */}
        <div>
          <h2 className="text-xl sm:text-2xl font-bold mb-2">About Us</h2>
          <p className="mb-2">
            Join our academy and gain the skills and knowledge to succeed in your academic journey.
          </p>
          <p className="mb-2 italic">“Learn, Grow, Achieve”</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 text-center border-t border-gray-300 dark:border-gray-700 pt-4 text-sm sm:text-base">
        &copy; {new Date().getFullYear()} My Academy. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
