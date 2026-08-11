import React from "react";
import {
  FiBookOpen,
  FiHeart,
  FiUsers,
  FiGlobe,
} from "react-icons/fi";
import { FaCross } from "react-icons/fa";

const beliefs = [
  {
    icon: <FiBookOpen size={30} />,
    title: "The Bible",
    description:
      "We believe the Holy Bible is the inspired, infallible, and authoritative Word of God. It is our final guide for faith, doctrine, and daily living.",
  },
  {
    icon: <FaCross size={26} />,
    title: "Salvation",
    description:
      "We believe salvation is a gift from God through Jesus Christ alone. By grace, through faith, every believer receives forgiveness, new life, and eternal hope.",
  },
  {
    icon: <FiGlobe size={30} />,
    title: "The Trinity",
    description:
      "We believe in one eternal God who exists in three Persons: the Father, the Son, and the Holy Spirit. Each Person is fully God and works together in perfect unity.",
  },
  {
    icon: <FiUsers size={30} />,
    title: "The Church",
    description:
      "We believe the Church is the Body of Christ, called to worship God, make disciples, demonstrate His love, and share the Gospel with the world.",
  },
  {
    icon: <FiHeart size={30} />,
    title: "Service",
    description:
      "We believe every believer is called to serve God and others with humility, excellence, and love by using the gifts God has graciously given.",
  },
];

const Belief = () => {
  return (
    <section className="bg-gradient-to-b from-white via-[#FCFCFC] to-[#F6F7FA] py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Heading */}

        <div className="mx-auto max-w-3xl text-center">
          <span className="font-inter text-sm font-semibold uppercase tracking-[0.45em] text-[#D4AF37]">
            Our Beliefs
          </span>

          <h2 className="mt-5 font-didot text-4xl font-semibold text-[#071628] md:text-5xl">
            What We Believe
          </h2>

          <div className="mx-auto mt-6 h-1 w-28 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F4D77B]" />

          <p className="mt-8 text-lg leading-8 text-gray-600">
            Everything we do is rooted in God's Word and centered on Jesus
            Christ. These biblical truths shape our worship, our mission, and
            the way we serve people every day.
          </p>
        </div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {beliefs.map((belief, index) => (
            <div
              key={index}
              className="group rounded-3xl border border-gray-200 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:shadow-2xl"
            >
              {/* Icon */}

              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#D4AF37] to-[#B8860B] text-white shadow-lg transition-all duration-500 group-hover:scale-110">
                {belief.icon}
              </div>

              {/* Title */}

              <h3 className="mt-8 font-didot text-3xl text-[#071628]">
                {belief.title}
              </h3>

              {/* Line */}

              <div className="mt-4 h-[3px] w-16 rounded-full bg-gradient-to-r from-[#D4AF37] to-transparent transition-all duration-500 group-hover:w-28" />

              {/* Description */}

              <p className="mt-6 leading-8 text-gray-600">
                {belief.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Statement */}

        <div className="mt-24 rounded-[40px] bg-gradient-to-r from-[#071628] via-[#0B2746] to-[#16365F] px-8 py-16 text-center shadow-2xl md:px-20">
          <h3 className="font-didot text-3xl text-white md:text-4xl">
            Christ is the Foundation of Everything We Do
          </h3>

          <p className="mx-auto mt-6 max-w-4xl text-lg leading-8 text-gray-300">
            Our beliefs are not merely statements of doctrine—they are the
            foundation of our worship, our fellowship, and our commitment to
            sharing the transforming love of Jesus Christ with our community and
            the world.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Belief;