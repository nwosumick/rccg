import React from "react";
import { Link } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";

import babalola from "../../assets/Images/babalola.jpg"
import obayemi from "../../assets/Images/obayemi.jpg"

const pastors = [
  {
    image: obayemi,
    name: "Pastor Joseph O. Obayemi",
    role: "Senior Pastor",
    description:
      "Passionate about teaching God's Word, raising disciples, and leading people into a deeper relationship with Jesus Christ.",
  },
  {
    image: babalola,
    name: "Pastor Wole Babalola",
    role: "Zonal Pastor",
    description:
      "Dedicated to prayer, family ministry, leadership development, and building a Christ-centered community.",
  },
];

const MeetPastor = () => {
  return (
    <section className="bg-gradient-to-b from-white via-[#FAFAFA] to-[#F5F6F8] py-28">

      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center">

          <span className="uppercase tracking-[0.45em] text-[#D4AF37] text-sm font-semibold">
            Meet Our Pastors
          </span>

          <h2 className="mt-5 font-didot text-5xl text-[#071628]">
            Shepherds After God's Own Heart
          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F5D982]" />

          <p className="mt-8 text-lg leading-8 text-gray-600">
            Our pastors are committed to faithfully preaching God's Word,
            serving with excellence, and leading people into a life-changing
            relationship with Jesus Christ.
          </p>

        </div>

        {/* Pastor Cards */}

        <div className="mt-20 grid gap-12 md:grid-cols-2">

          {pastors.map((pastor, index) => (

            <div
              key={index}
              className="group rounded-[40px] border border-gray-200 bg-white p-10 text-center shadow-xl transition-all duration-500 hover:-translate-y-3 hover:border-[#D4AF37]/40 hover:shadow-2xl"
            >

              {/* Glow */}

              <div className="relative mx-auto w-fit">

                <div className="absolute inset-0 rounded-full bg-[#D4AF37]/20 blur-3xl" />

                <div className="relative rounded-full bg-gradient-to-br from-[#D4AF37] via-[#F7E7A1] to-[#B8860B] p-2">

                  <img
                    src={pastor.image}
                    alt={pastor.name}
                    className="h-72 w-72 rounded-full border-[8px] border-white object-cover object-top shadow-2xl"
                  />

                </div>

              </div>

              <h3 className="mt-8 font-didot text-3xl text-[#071628]">
                {pastor.name}
              </h3>

              <p className="mt-2 uppercase tracking-[0.35em] text-[#D4AF37] text-sm">
                {pastor.role}
              </p>

              <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent" />

              <p className="mt-6 leading-8 text-gray-600">
                {pastor.description}
              </p>

            </div>

          ))}

        </div>

        {/* Quote */}

        <div className="mx-auto mt-24 max-w-5xl rounded-[40px] bg-gradient-to-r from-[#071628] via-[#0B2746] to-[#16365F] px-10 py-16 text-center shadow-2xl">

          <h3 className="font-didot text-3xl text-white md:text-4xl">
            "Leading People To Christ, Building Lives For Eternity."
          </h3>

          <p className="mt-6 text-lg leading-8 text-gray-300">
            Our prayer is that every person who walks through our doors
            experiences the love of Christ, grows in faith, and discovers
            God's purpose for their life.
          </p>

          <Link
            to="/live"
            className="mt-10 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-[#C89B2C] via-[#E5C14B] to-[#F7E7A1] px-9 py-5 font-semibold text-[#071628] transition hover:scale-105"
          >
            Watch Sermons
            <FiArrowRight />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default MeetPastor;