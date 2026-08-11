import React from "react";
import { motion } from "framer-motion";

import word from "../assets/Images/word.jpg";
import worship from "../assets/Images/worship.jpg";
import warfare from "../assets/Images/warfare.jpg";

const cards = [
  {
    title: "Word",
    image: word,
    text: "Building lives through sound biblical teaching and practical truth."
  },
  {
    title: "Worship",
    image: worship,
    text: "Encounter God's presence through passionate praise and worship."
  },
  {
    title: "Warfare",
    image: warfare,
    text: "Standing in faith through prayer, intercession and spiritual authority."
  }
];

const WordWorship = () => {
  return (
    <section className="bg-[#FAFAF8] py-24 lg:py-32">

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Heading */}

        <motion.div
          initial={{opacity:0,y:40}}
          whileInView={{opacity:1,y:0}}
          viewport={{once:true}}
          transition={{duration:.8}}
          className="text-center"
        >

          <span className="font-inter uppercase tracking-[0.45em] text-[#D4AF37] text-sm">
            OUR FOUNDATION
          </span>

          <h2 className="mt-5 font-didot text-4xl text-[#071628] md:text-5xl lg:text-6xl">
            Word • Worship • Warfare
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3D98B] to-transparent" />

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-600">
            Everything we do is built upon God's Word, expressed through heartfelt
            worship, and strengthened by fervent prayer.
          </p>

        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {cards.map((card,index)=>(
            <motion.div
              key={index}
              initial={{opacity:0,y:60}}
              whileInView={{opacity:1,y:0}}
              viewport={{once:true}}
              transition={{duration:.7,delay:index*.15}}
              className="group relative h-[550px] overflow-hidden rounded-[32px] shadow-[0_25px_60px_rgba(0,0,0,.08)]"
            >

              {/* Image */}

              <img
                src={card.image}
                alt={card.title}
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />

              {/* Overlay */}

              <div className="absolute inset-0 bg-gradient-to-t from-[#071628] via-[#071628]/30 to-transparent" />

              {/* Gold Glow */}

              <div className="absolute bottom-0 left-0 h-52 w-full bg-gradient-to-t from-[#D4AF37]/15 to-transparent opacity-0 transition duration-700 group-hover:opacity-100" />

              {/* Content */}

              <div className="absolute bottom-0 p-10">

                <span className="font-inter uppercase tracking-[0.35em] text-[#D4AF37] text-xs">
                  RCCG
                </span>

                <h3 className="mt-3 font-didot text-5xl text-white">
                  {card.title}
                </h3>

                <div className="mt-5 h-[2px] w-16 rounded-full bg-[#D4AF37]" />

                <p className="mt-6 leading-7 text-gray-200">
                  {card.text}
                </p>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default WordWorship;