import React from "react";
import { NavLink } from "react-router-dom";
import { FiArrowRight, FiCalendar, FiUsers } from "react-icons/fi";

import children from "../assets/Images/children.jpg";
import youth from "../assets/Images/youth.jpg";
import women from "../assets/Images/women.jpg";
import men from "../assets/Images/men.jpg";
import prayer from "../assets/Images/prayer.jpg";
import drama from "../assets/Images/drama.jpg";
import outreach from "../assets/Images/outreach.jpg";
import hero from "../assets/Images/ministryhero.jpg";

const ministries = [
  {
    title: "Children's Ministry",
    image: children,
    meeting: "Sunday • 9:00 AM",
    description:
      "Helping children know Christ through worship, Bible lessons, prayer and exciting activities.",
    link: "/ministries/children",
  },

  {
    title: "Youth Adults",
    image: youth,
    meeting: "Friday • 5:00 PM",
    description:
      "Raising passionate young believers through discipleship, worship and fellowship.",
    link: "/ministries/youth",
  },

  {
    title: "Good Women",
    image: women,
    meeting: "Thursday • 10:00 AM",
    description:
      "Encouraging women to grow spiritually while serving God, family and community.",
    link: "/ministries/women",
  },

  {
    title: "Redeemers Men",
    image: men,
    meeting: "Saturday • 7:00 AM",
    description:
      "Building godly men through leadership, accountability and biblical teachings.",
    link: "/ministries/men",
  },

  {
    title: "Prayer Ministry",
    image: prayer,
    meeting: "Thursday • 6:00 AM",
    description:
      "Standing in the gap through prayer, intercession and spiritual warfare.",
    link: "/ministries/prayer",
  },

  {
    title: "Dignified Divine Drama Group",
    image: drama,
    meeting: "Saturday • 4:00 PM",
    description:
      "Sharing the Gospel creatively through impactful stage productions and drama.",
    link: "/ministries/drama",
  },

  {
    title: "Evangelism Ministry",
    image: outreach,
    meeting: "Monthly",
    description:
      "Taking the love of Christ into communities through evangelism and outreach.",
    link: "/ministries/outreach",
  },
];

const Ministries = () => {
  return (
    <>
      {/* Hero */}

      <section className="relative h-[65vh] overflow-hidden">

        <img
          src={hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-black/60" />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06111F]/95 via-[#06111F]/75 to-[#06111F]/40" />

        <div className="relative z-10 flex h-full items-center">

          <div className="mx-auto max-w-7xl px-6 lg:px-8">

            <span className="font-inter uppercase tracking-[0.45em] text-[#D4AF37]">
              Ministries
            </span>

            <h1 className="mt-6 max-w-3xl font-didot text-5xl text-white md:text-7xl">
              Find Your Place
              <span className="mt-2 block text-[#D4AF37]">
                To Grow & Serve
              </span>
            </h1>

            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-300">
              Every believer has a place to belong. Explore our ministries
              and become part of a vibrant Christ-centered community.
            </p>

          </div>

        </div>

      </section>

      {/* Ministries */}

      <section className="bg-[#F8F6F2] py-28">

        <div className="mx-auto max-w-7xl px-6 lg:px-8">

          <div className="text-center">

            <span className="uppercase tracking-[0.45em] text-[#D4AF37]">
              Our Ministries
            </span>

            <h2 className="mt-6 font-didot text-5xl text-[#06111F]">
              Serving God.
              <br />
              Serving People.
            </h2>

            <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent" />

            <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
              Whether you're a child, youth, adult or simply looking for a
              place to serve, there's a ministry designed to help you grow
              spiritually and build meaningful relationships.
            </p>

          </div>

          {/* Cards */}

          <div className="mt-20 grid gap-10 md:grid-cols-2 xl:grid-cols-3">

            {ministries.map((item, index) => (

              <div
                key={index}
                className="group overflow-hidden rounded-[30px] bg-white shadow-xl transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
              >

                <div className="relative overflow-hidden">

                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-72 w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                </div>

                <div className="p-8">

                  <h3 className="font-didot text-3xl text-[#06111F]">
                    {item.title}
                  </h3>

                  <div className="mt-5 flex items-center gap-3 text-gray-600">

                    <FiCalendar className="text-[#D4AF37]" />

                    {item.meeting}

                  </div>

                  <div className="mt-3 flex items-center gap-3 text-gray-600">

                    <FiUsers className="text-[#D4AF37]" />

                    Open To Everyone

                  </div>

                  <p className="mt-6 leading-8 text-gray-600">
                    {item.description}
                  </p>

                  <NavLink
                    to={item.link}
                    className="mt-8 inline-flex items-center gap-3 font-semibold text-[#D4AF37] transition hover:gap-5"
                  >
                    Explore Ministry

                    <FiArrowRight />

                  </NavLink>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>
    </>
  );
};

export default Ministries;