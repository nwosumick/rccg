import React from "react";
import { NavLink } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import children from "../assets/Images/children.jpg";
import youth from "../assets/Images/youth2.jpg";
import worship from "../assets/Images/mainservice.jpg";

const SundayMinistries = () => {
  const ministries = [
    {
      title: "Children's Worship",
      subtitle: "Ages 3 - 12",
      description:
        "A joyful environment where children learn God's Word through worship, Bible lessons, games and prayer.",
      image: children,
      link: "/ministries",
    },
    {
      title: "Youth Worship",
      subtitle: "Teens & Young Adults",
      description:
        "Building a generation of passionate believers through worship, discipleship, fellowship and leadership.",
      image: youth,
      link: "/ministries",
    },
    {
      title: "Main Worship",
      subtitle: "For Everyone",
      description:
        "Experience heartfelt worship, biblical teaching and a welcoming family where lives are transformed.",
      image: worship,
      link: "/ministries",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#F8F6F2] py-28">

      {/* Background Glow */}

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-[#D4AF37]/10 blur-[150px]" />

      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#0E315A]/10 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="font-inter text-sm uppercase tracking-[0.45em] text-[#D4AF37]">
            Sunday Worship Ministries
          </span>

          <h2 className="mt-6 font-didot text-4xl text-[#06111F] md:text-5xl">
            Worship Together.
            <br />
            Grow Together.
          </h2>

          <div className="mx-auto mt-6 h-[3px] w-28 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F6E5A7] to-transparent" />

          <p className="mt-8 text-lg leading-8 text-gray-600">
            Wherever you are in life's journey, there's a place for you and your
            family to grow in Christ at RCCG Divine Assembly.
          </p>

        </div>

        {/* Ministry Cards */}

        <div className="mt-20 space-y-10">

          {ministries.map((item, index) => (

            <div
              key={index}
              className="group relative overflow-hidden rounded-[32px] shadow-2xl"
            >

              <img
                src={item.image}
                alt={item.title}
                className="h-[500px] w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-r from-[#06111F]/95 via-[#06111F]/70 to-transparent" />

              {/* Gold Glow */}

              <div className="absolute left-10 top-10 h-52 w-52 rounded-full bg-[#D4AF37]/20 blur-[120px]" />

              {/* Content */}

              <div className="absolute inset-0 flex items-center">

                <div className="max-w-xl px-10 lg:px-16">

                  <span className="font-inter text-xs uppercase tracking-[0.45em] text-[#D4AF37]">
                    {item.subtitle}
                  </span>

                  <h3 className="mt-5 font-didot text-4xl text-white lg:text-5xl">
                    {item.title}
                  </h3>

                  <p className="mt-6 leading-8 text-gray-300">
                    {item.description}
                  </p>

                  <NavLink
                    to="/ministries"
                    className="group/button mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E8C85A] to-[#FFF2C7] px-8 py-4 font-semibold text-[#06111F] shadow-xl transition-all duration-300 hover:-translate-y-1"
                  >
                    Learn More

                    <FiArrowRight className="transition-transform duration-300 group-hover/button:translate-x-1" />

                  </NavLink>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default SundayMinistries;