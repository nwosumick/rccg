import React from "react";
import { motion } from "framer-motion";

import welcome from "../assets/Images/welcome.jpg";
import worship from "../assets/Images/worship2.jpg";
import preaching from "../assets/Images/preaching2.jpg";
import fellowship from "../assets/Images/fellowship.jpg";

const expectations = [
  {
    image: welcome,
    title: "A Warm Welcome",
    description:
      "From the moment you arrive, our hospitality team is ready to receive you with warmth, kindness, and genuine love.",
  },
  {
    image: worship,
    title: "Powerful Worship",
    description:
      "Experience inspiring praise and worship that creates an atmosphere where lives are transformed by God's presence.",
  },
  {
    image: preaching,
    title: "Biblical Teaching",
    description:
      "Listen to practical, Christ-centered messages that inspire spiritual growth and everyday living.",
  },
  {
    image: fellowship,
    title: "A Loving Community",
    description:
      "Connect with people from different backgrounds who are growing together in faith, hope, and love.",
  },
];

const WhatToExpect = () => {
  return (
    <section className="bg-[#071628] py-24">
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
            YOUR EXPERIENCE
          </p>

          <h2 className="mt-5 font-didot text-4xl text-white md:text-5xl">
            What To Expect
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            Whether you're visiting for the first time or searching for
            a church home, here's what you can expect when you worship
            with us.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {expectations.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#D4AF37]"
            >

              {/* Image */}

              <div className="overflow-hidden">

                <img
                  src={item.image}
                  alt={item.title}
                  className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                />

              </div>

              {/* Content */}

              <div className="p-8">

                <h3 className="font-didot text-2xl text-white">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-gray-300">
                  {item.description}
                </p>

              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom Section */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-r from-[#0B1F3A] to-[#071628] p-12 text-center"
        >

          <h3 className="font-didot text-4xl text-white">
            Come Just As You Are
          </h3>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-gray-300">
            Whether you're exploring faith, returning to church, or
            looking for a place to belong, you'll always find open doors,
            warm smiles, heartfelt worship, and a loving church family at
            RCCG Divine Assembly.
          </p>

        </motion.div>

      </div>
    </section>
  );
};

export default WhatToExpect;