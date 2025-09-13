import React from "react";
import assets from "../assets/assets";
import { Link } from "react-router-dom";

const Footer = () => {
  
  return (
    <div className=" relative">
      <footer className="bg-blue-950 h-130">
        <div className="flex items-center space-x-2 ml-7 ">
          <img src={assets.rad_logo} className="h-10 w-25 mt-10 ml-8" alt="" />
          <h1 className="text-3xl font-bold text-white mt-10">Interiors</h1>
        </div>
        <div>
          <p className="text-blue-200 text-md font-semibold ml-15 mt-7">
            RAD Interiors brings together creativity, quality, and
            <br /> functionality to design spaces that truly reflect your
            <br /> lifestyle. From modern furniture collections to complete
            <br /> interior solutions, we focus on delivering elegant,
            practical,
            <br /> and timeless designs that transform houses into beautiful,
            <br /> comfortable homes.
          </p>
        </div>
        <div className="ml-150 absolute bg-blue-950 top-10">
          <h1 className="text-lg font-semibold text-white ">Quick Links</h1>
          <Link>
            <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
              Home
            </p>
          </Link>
          <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
            Cutomized
          </p>
          <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
            Collections
          </p>
          <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
            Our WOrks
          </p>
          <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
            Education
          </p>
          <p className=" block text-md font-semibold text-blue-200 hover:text-blue-500 mt-3">
            Contact
          </p>
        </div>
        <div className="ml-250 absolute bg-blue-950 top-10">
          <h1 className="text-lg font-semibold text-white">Get In Touch</h1>
          <p className="absolute left-0 top-9 text-md font-semibold text-blue-100">
            riduwanc48@gmail.com
          </p>
          <p className="text-md font-semibold text-blue-200 mt-8 inline-block">
            {" "}
            Manjeri, Malappuram, Kerala, India{" "}
          </p>
        </div>

        <div className="mt-40 h-px bg-blue-400 mx-14"></div>

        <div className="mt-10 mb-10 text-center text-blue-200 text-md ">
          © 2025 RAD Interiors. All rights reserved. Built with passion and
          modern web technologies.
        </div>

      </footer>
    </div>
  );
};

export default Footer;
