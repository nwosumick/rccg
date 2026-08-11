import React from "react";
import { motion } from "framer-motion";
import {
  FiClock,
  FiCalendar,
  FiBookOpen,
  FiHeart,
} from "react-icons/fi";

const services = [
  {
    icon: <FiCalendar size={28} />,
    title: "Sunday Worship Service",
    time: "9:00 AM",
    description:
      "Join us for a powerful time of worship, prayer, and the preaching of God's Word.",
  },
  {
    icon: <FiBookOpen size={28} />,
    title: "Tuesday Bible Study",
    time: "6:00 PM",
    description:
      "Grow deeper in your faith through practical Bible teaching and discussion.",
  },
  {
    icon: <FiHeart size={28} />,
    title: "Thursday Prayer Meeting",
    time: "6:00 PM",
    description:
      "Come together as a family to seek God's face and experience His power in prayer.",
  },
  {
    icon: <FiClock size={28} />,
    title: "Friday Holy Ghost Hour",
    time: "11:00 PM",
    description:
      "An atmosphere of intense worship, intercession, and divine encounters.",
  },
];

const ServiceTimes2 = () => {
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
            WORSHIP WITH US
          </p>

          <h2 className="mt-5 font-didot text-4xl text-white md:text-5xl">
            Service Times
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            We invite you to join us as we gather to worship, grow in God's
            Word, and experience His presence together.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="mt-16 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-300 hover:-translate-y-2 hover:border-[#D4AF37] hover:bg-white/10"
            >
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37] transition group-hover:bg-[#D4AF37] group-hover:text-[#071628]">
                {service.icon}
              </div>

              <h3 className="mt-6 text-2xl font-semibold text-white">
                {service.title}
              </h3>

              <p className="mt-3 text-3xl font-bold text-[#D4AF37]">
                {service.time}
              </p>

              <p className="mt-5 leading-7 text-gray-300">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTimes2;