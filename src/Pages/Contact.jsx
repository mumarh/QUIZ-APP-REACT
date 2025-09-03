import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { MapPinIcon, PhoneIcon, EnvelopeIcon } from "@heroicons/react/24/outline";
import { FaFacebook, FaLinkedin, FaGithub, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Contact = () => {
  const form = useRef();
  const [status, setStatus] = useState(""); 

  const sendEmail = (e) => {
    e.preventDefault();
    setStatus("sending");

    emailjs
      .sendForm("service_7qannt4", "template_rl254ll", form.current, {
        publicKey: "XuQZ-3n8qWD3K1rdk",
      })
      .then(
        () => {
          setStatus("success");
          form.current.reset(); 
          setTimeout(() => setStatus(""), 5000);
        },
        (error) => {
          setStatus("error");
          console.log(error.text);
          setTimeout(() => setStatus(""), 5000);
        }
      );
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row gap-8 items-stretch justify-center px-4 sm:px-6 lg:px-12 py-10 bg-gray-50 dark:bg-gray-900 transition-colors">
      {/* Left Side - Contact Info */}
      <div className="w-full md:w-1/2 flex flex-col bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white self-center">
          Contact Information
        </h2>
        <div className="flex flex-col items-center sm:items-start flex-1 justify-center mt-6">
          <p className="text-gray-600 dark:text-gray-400 text-center sm:text-left max-w-md">
            Welcome to <span className="font-semibold text-green-600">Your Academy</span>. We are dedicated to providing high-quality education and resources. Reach out anytime!
          </p>
          <ul className="mt-6 space-y-4 text-gray-700 dark:text-gray-300 w-full max-w-md text-center sm:text-left">
            <li className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <MapPinIcon className="w-5 h-5 text-green-500 shrink-0" />
              <span><strong>Address:</strong> Islamabad, Pakistan</span>
            </li>
            <li className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <PhoneIcon className="w-5 h-5 text-green-500 shrink-0" />
              <span><strong>Phone:</strong> +92 300 1234567</span>
            </li>
            <li className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
              <EnvelopeIcon className="w-5 h-5 text-green-500 shrink-0" />
              <span><strong>Email:</strong> your.email@example.com</span>
            </li>
          </ul>
          <div className="mt-10 w-full">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 dark:text-white mb-4 text-center sm:text-left">
              Follow Us
            </h3>
            <div className="flex justify-center sm:justify-start flex-wrap gap-5 text-2xl">
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-blue-600 transition transform hover:scale-110"><FaFacebook /></a>
              <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-blue-500 transition transform hover:scale-110"><FaLinkedin /></a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-black dark:hover:text-white transition transform hover:scale-110"><FaGithub /></a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-sky-500 transition transform hover:scale-110"><FaTwitter /></a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-pink-500 transition transform hover:scale-110"><FaInstagram /></a>
              <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="text-gray-600 dark:text-gray-300 hover:text-red-600 transition transform hover:scale-110"><FaYoutube /></a>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Contact Form */}
      <div className="w-full md:w-1/2 flex flex-col bg-white dark:bg-gray-800 shadow-lg rounded-2xl p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6">Get in Touch</h2>
        <form ref={form} onSubmit={sendEmail} className="space-y-4 flex-1 flex flex-col">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
            <input type="text" name="from_name" className="w-full p-3 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 border-gray-300 dark:border-gray-600" required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
            <input type="email" name="from_email" className="w-full p-3 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 border-gray-300 dark:border-gray-600" required />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Message</label>
            <textarea name="message" rows="5" className="w-full p-3 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-white focus:outline-none focus:ring-2 focus:ring-green-500 border-gray-300 dark:border-gray-600 resize-none" required />
          </div>

          {/* Status Message */}
          {status === "success" && (
            <p className="text-green-600 font-medium text-center">Message sent successfully!</p>
          )}
          {status === "error" && (
            <p className="text-red-600 font-medium text-center">Failed to send message. Try again.</p>
          )}

          <button
            type="submit"
            disabled={status === "sending"}
            className={`w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-semibold transition disabled:opacity-50`}
          >
            {status === "sending" ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16v-4l-3 3 3 3v-4a8 8 0 01-8-8z"></path>
                </svg>
                Sending...
              </>
            ) : (
              "Send Message"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
