import React from "react";
import { motion } from "framer-motion";
import { FiCheckCircle } from "react-icons/fi";

import welcomeTeam from "../assets/Images/welcometeam.webp";

const WelcomeTeam = () => {
  return (
    <section className="bg-[#071628] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2">

          {/* Image */}

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl"
          >
            <img
              src={welcomeTeam}
              alt="Welcome Team"
              className="h-[600px] w-full object-cover transition duration-700 hover:scale-105"
            />
          </motion.div>

          {/* Content */}

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
              WE CAN'T WAIT TO MEET YOU
            </p>

            <h2 className="mt-5 font-didot text-4xl text-white md:text-5xl">
              Our Welcome Team Is Ready For You
            </h2>

            <p className="mt-8 text-lg leading-8 text-gray-300">
              Visiting a new church can sometimes feel unfamiliar, but
              you won't have to do it alone. From the moment you arrive,
              our friendly hospitality team will be there to greet you,
              answer your questions, and help you feel right at home.
            </p>

            <div className="mt-10 space-y-6">

              <div className="flex items-start gap-4">
                <FiCheckCircle
                  className="mt-1 text-[#D4AF37]"
                  size={22}
                />

                <p className="text-gray-300">
                  Friendly greeters ready to welcome you.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FiCheckCircle
                  className="mt-1 text-[#D4AF37]"
                  size={22}
                />

                <p className="text-gray-300">
                  Assistance with seating and directions.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FiCheckCircle
                  className="mt-1 text-[#D4AF37]"
                  size={22}
                />

                <p className="text-gray-300">
                  Information about our ministries and church activities.
                </p>
              </div>

              <div className="flex items-start gap-4">
                <FiCheckCircle
                  className="mt-1 text-[#D4AF37]"
                  size={22}
                />

                <p className="text-gray-300">
                  A welcoming environment for individuals, couples, and families.
                </p>
              </div>

            </div>

            <div className="mt-12 rounded-2xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-6">
              <p className="text-lg italic leading-8 text-white">
                "We believe every guest is a gift from God. It would be
                our joy to welcome you and help make your first visit a
                memorable one."
              </p>

              <p className="mt-5 font-semibold text-[#D4AF37]">
                — RCCG Divine Assembly Hospitality Team
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default WelcomeTeam;