import React from "react";
import {
  FiClock,
  FiCalendar,
  FiMapPin,
} from "react-icons/fi";
import { NavLink } from "react-router-dom";

const ServiceTimes = () => {
  return (
    <section className="relative overflow-hidden bg-[#06111F] py-24">

      {/* Background */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#06111F_0%,#0A1E36_45%,#102B4C_100%)]" />

      {/* Gold Glow */}
      <div className="pointer-events-none absolute -top-40 left-0 h-[500px] w-[500px] rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      {/* Blue Glow */}
      <div className="pointer-events-none absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-blue-600/10 blur-[180px]" />

      {/* Pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "38px 38px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-inter text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
            Join Us In Worship
          </span>

          <h2 className="mt-6 font-didot text-4xl text-white md:text-5xl">
            Service Times
          </h2>

          <div className="mx-auto mt-6 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FFF5D6] to-transparent" />

          <p className="mt-8 text-lg leading-8 text-gray-300">
            Whether you're joining us for worship, prayer, or Bible study,
            there's always a place for you at RCCG Divine Assembly.
          </p>

        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {/* Sunday */}

          <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-3xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:bg-white/10">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

              <FiClock size={28} className="text-[#06111F]" />

            </div>

            <h3 className="mt-8 font-didot text-3xl text-white">
              Sunday
            </h3>

            <p className="mt-3 text-[#D4AF37] uppercase tracking-[0.25em] text-sm">
              Worship Service
            </p>

            <div className="mt-8 space-y-4 border-t border-white/10 pt-8">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  First Service
                </span>

                <span className="font-semibold text-white">
                  7:45 AM
                </span>

              </div>

                              <div className="flex justify-between whitespace-nowrap">
             
                 
                 <span className="text-gray-400">
                  Sunday school
                </span>

                <span className="font-semibold text-white lg:px-2 px-2">
                  9:00AM - 10:00 AM
                </span>
                  
              </div>


              <div className="flex justify-between">

                <span className="text-gray-400">
                  Second Service
                </span>

                <span className="font-semibold text-white">
                  10:00 AM
                </span>
                
              </div>

            </div>

          </div>

          {/* Midweek */}

          <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-3xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:bg-white/10">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

              <FiCalendar size={28} className="text-[#06111F]" />

            </div>

            <h3 className="mt-8 font-didot text-3xl text-white">
              Tuesday
            </h3>

            <p className="mt-3 text-[#D4AF37] uppercase tracking-[0.25em] text-sm">
              Digging Deep <br /> (Bible Study)
            </p>

            <div className="mt-8 border-t border-white/10 pt-8">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Time
                </span>

                <span className="font-semibold text-white">
                  6:00 PM
                </span>

              </div>

              <p className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-4 text-sm leading-7 text-gray-300">
                A midweek gathering for worship, Bible teaching, prayer,
                and spiritual growth.
              </p>

            </div>

          </div>

          {/* Prayer */}

          <div className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-3xl transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:bg-white/10">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

              <FiClock size={28} className="text-[#06111F]" />

            </div>

            <h3 className="mt-8 font-didot text-3xl text-white">
              Thursday
            </h3>

            <p className="mt-3 text-[#D4AF37] uppercase tracking-[0.25em] text-sm">
              Faith Clinic
            </p>

            <div className="mt-8 border-t border-white/10 pt-8">

              <div className="flex justify-between">

                <span className="text-gray-400">
                  Time
                </span>

                <span className="font-semibold text-white">
                  6:00 PM
                </span>

              </div>

                <p className="mt-6 rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-4 text-sm leading-7 text-gray-300">
                  Join us for focused prayer, healing, and pastoral counsel as we
                  seek God's presence for personal and communal restoration.
                </p>

            </div>

          </div>

          {/* Location */}

          <div className="group rounded-3xl border border-white/10 bg-gradient-to-br from-[#D4AF37] to-[#B8860B] p-8 text-[#06111F] shadow-[0_20px_60px_rgba(212,175,55,.3)] transition-all duration-500 hover:-translate-y-2">

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white">

              <FiMapPin size={28} />

            </div>

            <h3 className="mt-8 font-didot text-3xl">
              Visit Us
            </h3>

            <p className="mt-3 uppercase tracking-[0.25em] text-sm">
              Our Location
            </p>

            <div className="mt-8 border-t border-black/10 pt-8">

              <p className="leading-8">
                RCCG Divine Assembly
                <br />
                Lagos, Nigeria
              </p>

              <NavLink 
              to="/contact"
              className="mt-8 rounded-full inline-block bg-[#06111F] px-6 py-3 font-semibold text-white transition hover:bg-black">
                Get Directions
              </NavLink>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default ServiceTimes;