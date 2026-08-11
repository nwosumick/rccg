import React from "react";
import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";
import { FiPlayCircle } from "react-icons/fi";

import churchvideo from "../../assets/videos/churchvideo.mp4";

const AboutHero = () => {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover"
      >
        <source src={churchvideo} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Blue Overlay */}
      <div className="absolute inset-0 bg-[#06111F]/65" />

      {/* Strong Luxury Blue Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#06111F]/ via-[#0B2444]/85 to-[#123A63]/75" />

      {/* Gold Glow */}
      <div className="absolute -top-36 left-0 h-[650px] w-[650px] rounded-full bg-[#D4AF37]/20 blur-[170px]" />

      {/* Blue Glow */}
      <div className="absolute right-0 top-0 h-[650px] w-[650px] rounded-full bg-blue-600/25 blur-[180px]" />

      {/* Premium Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,rgba(0,0,0,.7)_100%)]" />

      {/* Luxury Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "40px 40px",
        }}
      />

      {/* Content */}
      <div className="relative z-20 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="max-w-3xl">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />

            <span className="mt-20 rounded-full border border-[#D4AF37]/25 bg-white/5 px-5 py-2 font-inter text-xs uppercase tracking-[0.4em] text-[#D4AF37] backdrop-blur-xl">
              About RCCG Divine Assembly
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="mt-10 font-didot text-5xl leading-[1.05] text-white md:text-6xl xl:text-7xl"
          >
            More Than A Church

            <span className="mt-3 block bg-gradient-to-r from-[#FFF7DD] via-[#E5C14B] to-[#B8860B] bg-clip-text text-transparent">
              We Are Family
            </span>
          </motion.h1>

          {/* Gold Line */}
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: 140 }}
            transition={{ delay: 0.8 }}
            className="mt-8 h-[3px] rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FFF4C2] to-transparent"
          />

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="mt-8 max-w-2xl font-inter text-lg leading-9 text-gray-300"
          >
            At RCCG Divine Assembly, we are committed to raising believers
            who passionately love God, faithfully serve others, and boldly
            impact their generation through the transforming power of Jesus
            Christ. Here, every person is welcomed, valued, and empowered
            to grow in faith.
          </motion.p>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="mt-12 flex flex-wrap gap-5"
          >
            <NavLink
              to="/live"
              className="group flex items-center gap-4 rounded-full border border-white/20 bg-white/10 px-9 py-5 text-white backdrop-blur-xl transition-all duration-500 hover:border-[#D4AF37] hover:bg-white/15"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] text-[#071628]">
                <FiPlayCircle size={18} />
              </span>

              Watch Live
            </NavLink>
          </motion.div>

        </div>
      </div>

      {/* Bottom Dark Fade */}
      <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-[#06111F] to-transparent" />

    </section>
  );
};

export default AboutHero;