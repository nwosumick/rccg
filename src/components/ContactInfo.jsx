import React from "react";
import { motion } from "framer-motion";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from "react-icons/fi";

const contactDetails = [
  {
    icon: <FiMapPin size={30} />,
    title: "Our Address",
    info: [
      "RCCG Divine Assembly",
      "3 Olatunde Kushimo Street, Alapere, Ketu, Lagos, Nigeria",
      "Lagos, Nigeria",
    ],
  },
  {
    icon: <FiPhone size={30} />,
    title: "Phone",
    info: [
      "+234 805 471 9726",
      "+234 ",
    ],
  },
  {
    icon: <FiMail size={30} />,
    title: "Email",
    info: [
      "info@rccgdivineassembly.org",
      "admin@rccgdivineassembly.org",
    ],
  },
  {
    icon: <FiClock size={30} />,
    title: "Office Hours",
    info: [
      "Monday - Friday",
      "9:00 AM - 5:00 PM",
    ],
  },
];

const ContactInfo = () => {
  return (
    <section className="bg-[#071628] py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            GET IN TOUCH
          </p>

          <h2 className="mt-5 font-didot text-4xl text-white md:text-5xl">
            Contact Information
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            Have questions before your visit? We'd love to hear from you.
            Reach out using any of the contact options below.
          </p>
        </motion.div>

        {/* Contact Cards */}

        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {contactDetails.map((item, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * .15 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37]"
            >

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37] transition group-hover:bg-[#D4AF37] group-hover:text-[#071628]">
                {item.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white">
                {item.title}
              </h3>

              <div className="mt-5 space-y-2">
                {item.info.map((text, i) => (
                  <p
                    key={i}
                    className="leading-7 text-gray-300"
                  >
                    {text}
                  </p>
                ))}
              </div>

            </motion.div>

          ))}

        </div>

        {/* Bottom CTA */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: .4 }}
          className="mt-20 rounded-3xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 p-10 text-center"
        >

          <h3 className="font-didot text-3xl text-white">
            We Look Forward to Meeting You
          </h3>

          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-gray-300">
            Whether you're exploring faith, searching for a church home,
            or simply have a question, our team is here to help.
            We can't wait to welcome you to RCCG Divine Assembly.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-5">

            <a
              href="tel:+2340000000000"
              className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#071628] transition hover:-translate-y-1 hover:bg-[#E5C14B]"
            >
              Call Us
            </a>

            <a
              href="mailto:info@rccgdivineassembly.org"
              className="rounded-full border border-white/20 bg-white/5 px-8 py-4 font-semibold text-white transition hover:border-[#D4AF37]"
            >
              Send an Email
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default ContactInfo;