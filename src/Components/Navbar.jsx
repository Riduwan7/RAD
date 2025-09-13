import React, { useState } from "react";
import { Link } from "react-router-dom";
import assets from "../assets/assets";

const Navbar = ({ theme, setTheme }) => {
  const [sidebarOpen, setSidebaropen] = useState(false);

  return (
    <div className="flex justify-between items-center px-4 sm:px-12 lg:px-24 xl:px-40 py-4 sticky
     top-0 z-20 backdrop-blur-xl font-medium bg-black ">
      <img src={assets.rad_logo} className="w-32 sm:w-40" alt="" />

      <div
        className={`text-white dark:text-white sm:text-sm ${
          !sidebarOpen ? "max-sm:w-0 overflow-hidden" : "max-sm:w-60 max-sm:pl-10"
        } max-sm:fixed top-0 bottom-0 right-0
        max-sm:min-h-screen max-sm:h-full max-sm:flex-col max-sm:bg-primary max-sm:text-white max-sm:pt-20 
        flex sm:items-center gap-5 transition-all `}
      >
        <img
          src={assets.close_icon}
          alt=""
          className="w-5 absolute right-4 top-4 sm:hidden "
          onClick={() => setSidebaropen(false)}
        />

        <p onClick={() => setSidebaropen(false)} className="sm:hover:border-b">
          Home
        </p>
        <p onClick={() => setSidebaropen(false)}  className="sm:hover:border-b">
          Customized
        </p>
        <p onClick={() => setSidebaropen(false)}  className="sm:hover:border-b">
          Collections
        </p>
        <p onClick={() => setSidebaropen(false)}  className="sm:hover:border-b">
          What We Do
        </p>
        <p onClick={() => setSidebaropen(false)}  className="sm:hover:border-b">
          Contact Us
        </p>

      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <img
          src={theme === "dark" ? assets.menu_icon_dark : assets.menu_icon}
          alt=""
          onClick={() => setSidebaropen(true)}
          className="w-8 sm:hidden"
        />

        <p
          className="text-sm max-sm:hidden flex items-center gap-2 bg-blue-900 text-white px-6 py-2
            rounded-full hover:scale-103 transition-all"
        >
          Connect <img src={assets.arrow_icon} width={14} alt="" />
        </p>

        <Link
          to="/login"
          className="text-sm max-sm:hidden flex items-center gap-2 bg-blue-900 text-white px-6 py-2
            rounded-full hover:scale-103 transition-all"
        >
          Login
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
