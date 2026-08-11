import React from "react";
import {
  FiMapPin,
  FiClock,
  FiPhone,
  FiMail,
  FiArrowRight,
} from "react-icons/fi";

const Contact = () => {
  return (
    <section className="relative overflow-hidden bg-[#FAF8F3] py-24">

      {/* Background Glow */}

      <div className="absolute -left-40 top-0 h-[450px] w-[450px] rounded-full bg-[#D4AF37]/10 blur-[180px]" />

      <div className="absolute bottom-0 right-0 h-[450px] w-[450px] rounded-full bg-blue-100 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="text-center">

          <span className="font-inter text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
            Visit Us
          </span>

          <h2 className="mt-5 font-didot text-4xl text-[#071628] md:text-5xl">
            We'd Love To Welcome You
          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#FFF5D6] to-transparent" />

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-gray-600">
            Whether it's your first visit or you've been part of our family
            for years, our doors are always open. Come experience heartfelt
            worship, biblical teaching and genuine fellowship.
          </p>

        </div>

        {/* Content */}

        <div className="mt-20 grid gap-16 lg:grid-cols-2">

          {/* Left */}

          <div>

            <div className="space-y-6">

              {/* Address */}

              <div className="flex gap-5 rounded-3xl border border-gray-200 bg-white p-7 shadow-xl">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

                  <FiMapPin
                    size={28}
                    className="text-white"
                  />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Church Address
                  </h3>

                  <p className="mt-3 leading-7 text-gray-600">
                    RCCG Divine Assembly
                    <br />
                      3 Olatunde Kushimo Street, Alapere, Ketu, Lagos, Nigeria
                    <br />
                    Lagos, Nigeria
                  </p>

                </div>

              </div>

              {/* Service Times */}

              <div className="flex gap-5 rounded-3xl border border-gray-200 bg-white p-7 shadow-xl">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

                  <FiClock
                    size={28}
                    className="text-white"
                  />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Service Times
                  </h3>

                  <p className="mt-3 text-gray-600">

                    Sunday Worship
                    <br />

                    7:45 AM & 10:00 AM

                    <br /><br />

                    Tuesday Bible Study

                    <br />

                    6:00 PM
                      
                      <br /><br />
                    Thursday Faith Clinic
                    
                    <br />

                    6:00PM


                  </p>


                  

                </div>

              </div>

              {/* Phone */}

              <div className="flex gap-5 rounded-3xl border border-gray-200 bg-white p-7 shadow-xl">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

                  <FiPhone
                    size={28}
                    className="text-white"
                  />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Phone Number
                  </h3>

                  <p className="mt-3 text-gray-600">
                    0805 471 9726
                  </p>

                </div>

              </div>

              {/* Email */}

              <div className="flex gap-5 rounded-3xl border border-gray-200 bg-white p-7 shadow-xl">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B]">

                  <FiMail
                    size={28}
                    className="text-white"
                  />

                </div>

                <div>

                  <h3 className="font-didot text-2xl text-[#071628]">
                    Email Address
                  </h3>

                  <p className="mt-3 text-gray-600">
                    info@divineassembly.org
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* Right */}

          <div>

            <div className="overflow-hidden rounded-[32px] bg-white p-4 shadow-2xl">

              <iframe
                title="Church Location"
                src="https://www.google.com/maps?q=Lagos,Nigeria&output=embed"
                className="h-[500px] w-full rounded-[24px]"
                loading="lazy"
              />

            </div>

            <div className="mt-8 rounded-[30px] bg-[#071628] p-8 text-center">

              <h3 className="font-didot text-3xl text-white">
                Need Directions?
              </h3>

              <p className="mt-4 text-gray-300">
                Click below to navigate directly to our church using
                Google Maps.
              </p>

              <a
                href="https://maps.google.com/?q=Lagos,Nigeria"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#E5C14B] px-8 py-4 font-semibold text-[#071628] transition-all duration-300 hover:scale-105"
              >
                Get Directions

                <FiArrowRight />

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
};

export default Contact;