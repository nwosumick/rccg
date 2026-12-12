import React from "react";
import { motion } from "framer-motion";
import { NavLink } from "react-router-dom";
import { FiArrowRight, FiCheck } from "react-icons/fi";

import building from "../assets/Images/building.jpg";

const AboutPreview = () => {

  return (
    <section className="relative overflow-hidden bg-[#FAFAF8] py-24 lg:py-32">

      {/* Decorative Background */}

      <div className="pointer-events-none absolute -top-40 right-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[140px]" />

      <div className="pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full bg-[#0E315A]/5 blur-[120px]" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="grid items-center gap-20 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="relative"
          >

            {/* Gold Border */}

            <div className="absolute -left-5 -top-5 h-full w-full rounded-[35px] border-2 border-[#D4AF37]/30"></div>

            <img
              src={building}
              alt="RCCG Divine Assembly"
              className="relative z-10 h-[620px] w-full rounded-[30px] object-cover shadow-[0_30px_70px_rgba(0,0,0,.15)]"
            />

            {/* Floating Card */}

            <div className="absolute -bottom-8 right-8 z-20 pointer-events-none rounded-3xl border border-white/50 bg-white/90 p-6 backdrop-blur-xl shadow-2xl">

              <h3 className="font-didot text-5xl text-[#071628]">
                2
              </h3>

              <p className="mt-2 text-sm uppercase tracking-[0.25em] text-[#D4AF37]">
                Years of Ministry
              </p>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: .8 }}
            className="relative z-10"
          >

            <span className="font-inter text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
              ABOUT US
            </span>

            <h2 className="mt-6 font-didot text-4xl leading-tight text-[#071628] md:text-5xl lg:text-6xl">

              A Place to Belong.

              <span className="mt-3 block text-[#D4AF37]">
                Where Faith Comes Alive.
              </span>

            </h2>

            <div className="mt-8 h-1 w-24 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F2D783] to-transparent" />

            <p className="mt-8 text-lg leading-8 text-gray-600">

              RCCG Divine Assembly is a Christ-centered church committed
              to helping people know God, grow spiritually, discover
              their purpose, and impact the world through the love of
              Jesus Christ.

            </p>

            {/* Mission & Vision */}

            <div className="mt-10 space-y-6">

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

                  <FiCheck className="text-[#D4AF37]" size={22} />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Our Mission
                  </h3>

                  <p className="mt-2 leading-7 text-gray-600">
                    Raising disciples who live for Christ, influence
                    society and make heaven.
                  </p>

                </div>

              </div>

              <div className="flex items-start gap-4">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D4AF37]/10">

                  <FiCheck className="text-[#D4AF37]" size={22} />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Our Vision
                  </h3>

                  <p className="mt-2 leading-7 text-gray-600">
                    Building a community where lives are transformed,
                    hope is restored, and God's presence is experienced.
                  </p>

                </div>

              </div>

            </div>

            {/* Button */}

            <NavLink
              to="/about"
              onClick={() => window.scrollTo(0, 0)}
              className="relative z-20 mt-12 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C89B2C] via-[#E5C14B] to-[#F5E3A5] px-8 py-4 font-semibold text-[#071628] shadow-[0_20px_50px_rgba(212,175,55,.35)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_30px_70px_rgba(212,175,55,.45)] cursor-pointer active:scale-95"
            >

              Learn More

              <FiArrowRight />

            </NavLink>

          </motion.div>

        </div>

      </div>

    </section>
  );
};

export default AboutPreview;