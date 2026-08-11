import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiPlayCircle,
  FiClock,
  FiMapPin,
} from "react-icons/fi";

import Mk from "../assets/Images/Mk.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen overflow-hidden mt-10">

      {/* Background Image */}

      <img
        src={Mk}
        alt="RCCG Divine Assembly"
        className="absolute inset-0 h-full w-full object-cover object-[72%_center] lg:object-center scale-105"
      />

      {/* Cinematic Overlay */}

      <div className="absolute inset-0 bg-black/45" />

      {/* Luxury Gradient */}

      <div className="absolute inset-0 bg-gradient-to-r
      from-[#020817]/95
      via-[#07192F]/78
      via-40%
      to-[#07192F]/25" />

      {/* Gold Glow */}

      <div className="absolute -top-36 -left-24 h-[700px] w-[700px] rounded-full bg-[#D4AF37]/20 blur-[180px]" />

      {/* Blue Glow */}

      <div className="absolute top-0 right-0 h-[650px] w-[650px] rounded-full bg-[#2563EB]/15 blur-[180px]" />

      {/* Bottom Light */}

      <div className="absolute bottom-0 left-1/2 h-[260px] w-[900px] -translate-x-1/2 rounded-full bg-white/10 blur-[170px]" />

      {/* Premium Vignette */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,.65)_100%)]" />

      {/* Luxury Pattern */}

      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "38px 38px",
        }}
      />

      {/* Hero Content */}

      <div className="relative z-10 flex min-h-screen items-center">

        <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">

          <div className="max-w-3xl">

            {/* Church Label */}

            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: .7 }}
              className="inline-flex items-center gap-4"
            >

              <div className="h-px w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />

              <span className="font-inter text-xs uppercase tracking-[0.45em] text-[#D4AF37]">
                RCCG DIVINE ASSEMBLY
              </span>

            </motion.div>

            {/* Welcome */}

            <motion.h3
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .2 }}
              className="mt-8 font-didot text-3xl italic text-white"
            >
              Welcome Home
            </motion.h3>

            {/* Heading */}

            <motion.h1
              initial={{ opacity: 0, y: 70 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .9 }}
              className="mt-6 font-didot text-5xl leading-[1.03] text-white md:text-6xl xl:text-7xl"
            >

              Experience

              <span className="block bg-gradient-to-r
              from-[#FFF8E0]
              via-[#E5C14B]
              to-[#B8860B]
              bg-clip-text text-transparent">

                God's Presence

              </span>

              Every Moment

            </motion.h1>

            {/* Gold Accent */}

            <motion.div
              initial={{ width: 0 }}
              animate={{ width: 120 }}
              transition={{ delay: .8 }}
              className="mt-8 h-[3px] rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FFF5D6] to-transparent"
            />

            {/* Description */}

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .9 }}
              className="mt-8 max-w-xl font-inter text-lg leading-9 text-gray-300"
            >
              Welcome to RCCG Divine Assembly—a Christ-centered family
              where worship is heartfelt, faith grows stronger, hope is
              restored, and lives are transformed through the power of
              Jesus Christ.
            </motion.p>

            {/* Buttons */}

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1 }}
              className="mt-10 mb-10 flex flex-wrap gap-5"
            >

              <NavLink
                to="/visit"
                className="group flex items-center gap-3 rounded-full
                bg-gradient-to-r
                from-[#C89B2C]
                via-[#E5C14B]
                to-[#FFF2C7]
                px-10 py-5
                font-semibold
                text-[#071628]
                shadow-[0_25px_70px_rgba(212,175,55,.45)]
                transition-all
                duration-500
                hover:-translate-y-1
                hover:shadow-[0_35px_100px_rgba(212,175,55,.6)]"
              >

                Plan Your Visit

                <FiArrowRight className="transition group-hover:translate-x-1"/>

              </NavLink>

              <NavLink
                to="/live"
                className="group flex items-center gap-4 rounded-full
                border border-white/15
                bg-white/5
                px-10 py-5
                text-white
                backdrop-blur-2xl
                transition-all duration-500
                hover:border-[#D4AF37]
                hover:bg-white/10"
              >

                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-[#071628]">

                  <FiPlayCircle size={18}/>

                </span>

                Watch Live

              </NavLink>

            </motion.div>

          </div>

        </div>

      </div>

      {/* Floating Glass Cards */}

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 z-20 w-full max-w-7xl -translate-x-1/2 px-6"
      >
     


      </motion.div>

    </section>
  );
};

export default Hero;