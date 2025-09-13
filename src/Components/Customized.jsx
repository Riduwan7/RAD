import React from "react";
import assets from "../assets/assets";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, duration: 0.6 }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" }
  }
};

const Customized = () => {
  return (
    <div id="customized" className="relative w-full h-250 bg-blue-50">
      <div>
        <img
          src={assets.custom}
          className="absolute top-45 left-1/2 -translate-x-1/2 -translate-y-1/2"
          alt="custom"
        />
      </div>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
      >
        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="w-202 h-75 absolute top-80 left-15 group"
        >
          <Link to="/kitchen" className="block w-full h-full relative">
            <motion.img
              src={assets.kitchen}
              alt="kitchen"
              className="w-full h-full object-cover transition duration-300"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
            <div className="absolute inset-0 bg-transparent group-hover:bg-white/65 transition duration-300" />
            <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white group-hover:text-gray-900 transition duration-300">
              KITCHEN
            </h1>
          </Link>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="w-100 h-50 absolute top-157 left-15 group"
        >
          <Link to="/dining" className="block w-full h-full relative">
            <motion.img
              src={assets.dining}
              alt="dining"
              className="w-full h-full object-cover transition duration-300"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
            <div className="absolute inset-0 bg-transparent group-hover:bg-white/65 transition duration-300" />
            <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white group-hover:text-gray-900 transition duration-300">
              DINING
            </h1>
          </Link>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="w-100 h-50 absolute top-157 left-117 group"
        >
          <Link to="/living" className="block w-full h-full relative">
            <motion.img
              src={assets.living}
              alt="living"
              className="w-full h-full object-cover transition duration-300"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
            <div className="absolute inset-0 bg-transparent group-hover:bg-white/65 transition duration-300" />
            <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white group-hover:text-gray-900 transition duration-300">
              LIVING
            </h1>
          </Link>
        </motion.div>

        <motion.div
          variants={cardVariants}
          whileHover={{ y: -6 }}
          className="w-100 h-127 absolute top-80 left-219 group"
        >
          <Link to="/bedroom" className="block w-full h-full relative">
            <motion.img
              src={assets.bedroom}
              alt="bedroom"
              className="w-full h-full object-cover transition duration-300"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
            />
            <div className="absolute inset-0 bg-transparent group-hover:bg-white/65 transition duration-300" />
            <h1 className="absolute inset-0 flex items-center justify-center text-5xl font-bold text-white group-hover:text-gray-900 transition duration-300">
              BED ROOM
            </h1>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Customized;
