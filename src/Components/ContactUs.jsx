import React from "react";
import Title from "./Title";
import assets from "../assets/assets";

const ContactUs = () => {
  return (
    <div
      id="contact-us"
      className="flex flex-col items-center gap-7 h-170 min-h-[90vh] px-4 sm:px-12 lg:px-24 xl:px-40 pt-20 text-gray-900 dark:text-white"
    >
      <Title
        title="Reach out to us"
        desc="Interior design is the art of creating functional, aesthetic, and comfortable spaces that reflect personality and style."
      />

      <form className="grid sm:grid-cols-2 gap-3 sm:gap-5 max-w-2xl w-full">
        <div>
          <p className="mb-2 text-sm font-medium">Your Name</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.person_icon} alt="" />
            <input
              type="text"
              placeholder="Enter your name"
              className="w-full p-3 text-sm outline-none placeholder-gray-700 dark:placeholder-gray-300"
              required
            />
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium">Email ID</p>
          <div className="flex pl-3 rounded-lg border border-gray-300 dark:border-gray-600">
            <img src={assets.email_icon} alt="" />
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full p-3 text-sm outline-none placeholder-gray-700 dark:placeholder-gray-300"
              required
            />
          </div>
        </div>

        <div className="sm:col-span-2">
          <p className="mb-2 text-sm font-medium">Message</p>
          <textarea
            rows={8}
            placeholder="Enter your message"
            className="w-full p-3 text-sm outline-none rounded-lg border border-gray-300 dark:border-gray-600 placeholder-gray-700 dark:placeholder-gray-300"
          />
        </div>

        {/* ✅ Attractive Submit Button */}
        <div className="sm:col-span-2 mt-4">
          <button
    type="submit"
    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-medium px-8 py-3 rounded-lg shadow-lg hover:from-indigo-600 hover:to-purple-700 hover:scale-[1.02] transition-transform duration-300"
  >
    Submit
    <img src={assets.arrow_icon} alt="arrow" className="w-4 h-4" />
  </button>
        </div>
      </form>
    </div>
  );
};

export default ContactUs;
