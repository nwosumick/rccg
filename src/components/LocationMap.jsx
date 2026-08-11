import React from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiNavigation,
  FiPhone,
  FiMail,
} from "react-icons/fi";

const LocationMap = () => {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            FIND US
          </p>

          <h2 className="mt-5 font-didot text-4xl text-[#06111F] md:text-5xl">
            Visit Our Church
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We'd love to meet you in person. Find our location below and
            plan your visit with ease.
          </p>
        </motion.div>

        {/* Content */}
        <div className="mt-16 grid gap-10 lg:grid-cols-2">
          {/* Information Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-3xl border border-gray-200 bg-white p-10 shadow-xl"
          >
            {/* Address */}
            <div className="flex items-start gap-5">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37]">
                <FiMapPin size={26} />
              </div>

              <div>
                <h3 className="text-2xl font-semibold text-[#06111F]">
                  Church Address
                </h3>

                <p className="mt-3 leading-8 text-gray-600">
                  RCCG Divine Assembly
                  <br />
                 3 Olatunde Kushimo Street, Alapere, Ketu, Lagos, Nigeria
                  <br />
                   Lagos, Nigeria
                  <br />
                  Nigeria
                </p>
              </div>
            </div>

            {/* Contact */}
            <div className="mt-10 space-y-8">
              <div className="flex items-center gap-5">
                <div className="rounded-xl bg-[#D4AF37]/15 p-3 text-[#D4AF37]">
                  <FiPhone />
                </div>

                <div>
                  <p className="text-sm text-gray-500">Phone</p>
                  <p className="text-[#06111F]">+234 805 471 9726</p>
                </div>
              </div>

              <div className="flex items-center gap-5">
                <div className="rounded-xl bg-[#D4AF37]/15 p-3 text-[#D4AF37]">
                  <FiMail />
                </div>

                <div>
                  <p className="text-sm text-gray-500">Email</p>
                  <p className="text-[#06111F]">
                    info@rccgdivineassembly.org
                  </p>
                </div>
              </div>
            </div>

            {/* Button */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#06111F] transition-all duration-300 hover:-translate-y-1 hover:bg-[#E5C14B]"
            >
              <FiNavigation />
              Get Directions
            </a>
          </motion.div>

          {/* Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-3xl border border-gray-200 shadow-xl"
          >
            <iframe
              title="Church Location"
              src="https://www.google.com/maps/embed?pb="
              className="h-[550px] w-full"
              loading="lazy"
              allowFullScreen
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LocationMap;