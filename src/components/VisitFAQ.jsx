import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiChevronDown } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const faqs = [
  {
    question: "What should I wear?",
    answer:
      "There is no dress code at RCCG Divine Assembly. Whether you prefer casual or formal attire, you are welcome just as you are.",
  },
  {
    question: "Where is the church located?",
    answer:
      "We are conveniently located in Lagos, Nigeria. You can find our full address and directions in the Location section of this page.",
  },
  {
    question: "How long is the Sunday service?",
    answer:
      "Our Sunday Worship Service typically lasts between 2 and 2½ hours, including praise and worship, prayer, and the preaching of God's Word.",
  },
  {
    question: "Is there a place for children?",
    answer:
      "Yes. We have a safe, engaging Children's Ministry where kids learn about Jesus through age-appropriate Bible lessons, worship, and fun activities.",
  },
  {
    question: "Can I attend if I'm visiting for the first time?",
    answer:
      "Absolutely! We love welcoming first-time guests. Our hospitality team will be available to greet you, answer your questions, and help you feel at home.",
  },
  {
    question: "Do I need to register before visiting?",
    answer:
      "Registration isn't required, but completing our First Timer Registration Form helps us prepare to welcome you and make your visit even more enjoyable.",
  },
];

const VisitFAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center"
        >
          <p className="font-inter text-sm uppercase tracking-[0.35em] text-[#D4AF37]">
            QUESTIONS?
          </p>

          <h2 className="mt-5 font-didot text-4xl text-[#06111F] md:text-5xl">
            Frequently Asked Questions
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            We want your first visit to be comfortable and enjoyable.
            Here are answers to some common questions.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="mt-16 space-y-5">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex w-full items-center justify-between px-8 py-6 text-left"
              >
                <h3 className="font-semibold text-lg text-[#06111F]">
                  {faq.question}
                </h3>

                <FiChevronDown
                  className={`text-[#D4AF37] transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                  size={24}
                />
              </button>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35 }}
                    className="overflow-hidden"
                  >
                    <div className="border-t border-gray-100 px-8 py-6">
                      <p className="leading-8 text-gray-600">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-16 rounded-3xl bg-[#071628] p-10 text-center"
        >
          <h3 className="font-didot text-3xl text-white">
            Still Have Questions?
          </h3>

          <p className="mt-5 text-lg leading-8 text-gray-300">
            We'd be happy to help. Feel free to contact our church office
            or speak with one of our hospitality team members—we're here
            to make your first visit as comfortable as possible.
          </p>

          <NavLink 
          to="/contact" className="mt-8 inline-block rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#06111F] transition hover:bg-[#E5C14B]">
            Contact Us
          </NavLink>
        </motion.div>
      </div>
    </section>
  );
};

export default VisitFAQ;