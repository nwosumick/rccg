import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FiArrowRight, FiPlayCircle } from "react-icons/fi";

const VisitCTA = () => {
  return (
    <section className="relative overflow-hidden bg-[#06111F] py-28">
      {/* Background Glow */}
      <div className="absolute -top-32 left-0 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/20 blur-[170px]" />

      <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-[170px]" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-8">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]"
        >
          WE'D LOVE TO MEET YOU
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 font-didot text-4xl leading-tight text-white md:text-5xl lg:text-6xl"
        >
          We Can't Wait
          <span className="block text-[#D4AF37]">
            To Welcome You
          </span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-300"
        >
          Whether you're visiting alone, with your family, or bringing
          friends, you'll find a place where you are loved, encouraged,
          and inspired to grow in your relationship with Jesus Christ.
          We look forward to worshipping with you at RCCG Divine Assembly.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-12 flex flex-wrap items-center justify-center gap-5"
        >
          <a
            href="#first-timer-form"
            className="inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#06111F] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5C14B]"
          >
            Register Your Visit
            <FiArrowRight />
          </a>

          <NavLink
            to="/live"
            className="inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white backdrop-blur-xl transition-all duration-300 hover:border-[#D4AF37] hover:bg-white/10"
          >
            <FiPlayCircle />
            Watch Live
          </NavLink>
        </motion.div>

        {/* Bottom Text */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-12 text-gray-400"
        >
          "Come and see what God is doing at RCCG Divine Assembly."
        </motion.p>
      </div>
    </section>
  );
};

export default VisitCTA;