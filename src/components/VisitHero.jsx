import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import { NavLink } from "react-router-dom";

import visitHero from "../assets/Images/first.jpg";

const VisitHero = () => {
  return (
    <section className="relative min-h-[90vh] overflow-hidden">
      {/* Background Image */}
      <img
        src={visitHero}
        alt="Visit RCCG Divine Assembly"
        className="absolute inset-0 h-full w-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Premium Blue Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#0B1F3A]/90 via-[#143A63]/60 to-transparent" />

      {/* Gold Glow */}
      <div className="absolute -top-40 -left-20 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/20 blur-[180px]" />

      {/* Content */}
      <div className="relative z-10 flex min-h-[90vh] items-center">
        <div className="mx-auto w-full max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            {/* Small Heading */}
            <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
              RCCG DIVINE ASSEMBLY
            </p>

            {/* Main Heading */}
            <h1 className="mt-6 font-didot text-5xl leading-tight text-white md:text-6xl lg:text-7xl">
              Plan Your
              <span className="block text-[#D4AF37]">
                First Visit
              </span>
            </h1>

            {/* Description */}
            <p className="mt-8 text-lg leading-8 text-gray-200">
              We'd love to welcome you to RCCG Divine Assembly. Whether
              you're visiting for the first time or searching for a
              church to call home, our doors and hearts are open to you.
              Come experience uplifting worship, biblical teaching, and
              a loving community where you truly belong.
            </p>


          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisitHero;