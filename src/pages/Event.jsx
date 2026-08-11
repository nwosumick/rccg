import React from "react";
import { motion } from "framer-motion";
import {
  FiCalendar,
  FiBookOpen,
  FiHeart,
  FiHome,
} from "react-icons/fi";

import sundayservice from '../assets/Images/sundayservice.jpg';
import biblestudy from "../assets/Images/biblestudy.jpg";
import prayerservice from "../assets/Images/prayerservice.jpg";
import housefellowship from "../assets/Images/housefellowship.png"
import { NavLink } from "react-router-dom";

const services = [
  {
    day: "Sunday",
    title: "Worship Service & Sunday School",
    image: sundayservice,
    icon: <FiCalendar size={24} />,
    time: "7:45AM",
    description:
      "Join us every Sunday for powerful worship, inspiring messages, and Sunday School that helps you grow deeper in God's Word.",
  },
  {
    day: "Tuesday",
    title: "Digging Deep (Bible Study)",
    image: biblestudy,
    icon: <FiBookOpen size={24} />,
    time: "6:00 PM",
    description:
      "A rich and interactive Bible study where we carefully explore the Scriptures and strengthen our understanding of God's Word.",
  },
  {
    day: "Thursday",
    title: "Faith Clinic (Prayer Service)",
    image: prayerservice,
    icon: <FiHeart size={24} />,
    time: "6:00 PM",
    description:
      "Experience an atmosphere of prayer, healing, deliverance, thanksgiving, and divine encounters through the power of God.",
  },
  {
    day: "Sunday Evening",
    title: "House Fellowship",
    image: housefellowship,
    icon: <FiHome size={24} />,
    time: "5:00 PM",
    description:
      "Connect with believers in smaller fellowship centers for Bible discussions, prayers, encouragement, and Christian family life.",
  },
];

const Event = () => {
  return (
    <section className="bg-gradient-to-b from-[#06111F] via-[#0A2746] to-[#06111F] py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="uppercase tracking-[6px] text-[#D4AF37] font-semibold">
            Join Us
          </p>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Weekly Church Schedule
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto mt-6 text-lg leading-relaxed">
            We invite you to worship, learn God's Word, pray together, and
            experience genuine Christian fellowship throughout the week.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-10">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              viewport={{ once: true }}
              className="overflow-hidden rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-[#D4AF37] duration-300 shadow-xl"
            >
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-72 object-cover hover:scale-110 duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#06111F] via-transparent to-transparent" />

                <div className="absolute bottom-5 left-5 bg-[#D4AF37] text-[#06111F] font-bold px-4 py-2 rounded-full">
                  {service.day}
                </div>
              </div>

              <div className="p-8">
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-14 h-14 rounded-full bg-[#D4AF37] text-[#06111F] flex items-center justify-center">
                    {service.icon}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-white">
                      {service.title}
                    </h3>

                    <p className="text-[#D4AF37] font-semibold mt-1">
                      {service.time}
                    </p>
                  </div>
                </div>

                <p className="text-gray-300 leading-8">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          viewport={{ once: true }}
          className="mt-20 text-center bg-[#0A2037] rounded-3xl p-10 border border-[#D4AF37]/20"
        >
          <h3 className="text-3xl font-bold text-white mb-4">
            You're Always Welcome
          </h3>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg leading-8">
            Whether you're visiting for the first time or looking for a church
            family, our doors are always open. Come and experience heartfelt
            worship, life-changing teaching, and a loving community where Christ
            is at the center.
          </p>

          <NavLink to="/visit" className="mt-8 px-8 py-4 inline-block rounded-full bg-[#D4AF37] text-[#06111F] font-bold hover:bg-yellow-400 duration-300">
            Plan Your Visit
          </NavLink>
        </motion.div>
      </div>
    </section>
  );
};

export default Event;