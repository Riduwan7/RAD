import React from "react";
import assets from "../assets/assets";
import { motion } from "framer-motion";

const headingVariants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 1.2, ease: "easeInOut" }, // medium-slow
  },
  hover: {
    textShadow: "0px 0px 22px rgba(255,255,255,0.55)",
    transition: { duration: 0.5, ease: "easeInOut" },
  },
};

const paragraphVariants = {
  hidden: { opacity: 0, y: 20 },
  show: (delay = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 1.4, ease: "easeInOut", delay },
  }),
};

const HomePage = () => {
  return (
    <div
      id="home"
      className="relative w-full bg-gradient-to-r from-black/60 via-black/30 to-transparent"
    >
      <img
        src={assets.homeImage}
        className="w-full h-auto object-cover brightness-50"
        alt="home"
      />

      <div>
        {/* Heading */}
        <motion.h1
          className="absolute top-45 left-15 text-7xl font-bold font-serif text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.65)]"
          variants={headingVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          whileHover="hover"
        >
          RAD Interiors
        </motion.h1>

        {/* Paragraph 1 */}
        <motion.p
          className="absolute top-80 left-15 text-xl font-semibold font-serif text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)]"
          variants={paragraphVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.4}
        >
          Welcome to RAD Interiors, where creativity meets comfort. We believe
          <br />
          every home deserves to tell a story – one that reflects your
          personality,
          <br /> lifestyle, and dreams. With a perfect blend of modern design,
          timeless
          <br /> elegance, and quality craftsmanship, we transform ordinary
          spaces into
          <br /> extraordinary living experiences. From stylish furniture to
          complete
          <br /> interior solutions, RAD Interiors is here to make your home not
          just
          <br /> beautiful, but truly yours.
        </motion.p>

        {/* Paragraph 2 */}
        <motion.p
          className="absolute top-140 left-15 text-xl font-semibold font-serif text-white drop-shadow-[0_3px_12px_rgba(0,0,0,0.55)]"
          variants={paragraphVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          custom={0.8}
        >
          Every design we create at RAD Interiors is driven by a passion for
          detail
          <br /> and a commitment to quality. Whether it’s modern elegance,
          timeless
          <br /> classics, or cozy comfort, we bring together the finest
          materials and
          <br /> craftsmanship to create interiors that truly inspire. With us,
          your home
          <br /> becomes more than just a space – it becomes a reflection of who
          you are.
        </motion.p>
      </div>
    </div>
  );
};

export default HomePage;
