import React, { useEffect, useState } from "react";
import { FiArrowUp } from "react-icons/fi";

import Hero from "../components/Hero";
import WordWorship from "../components/WordWorship";
import AboutPreview from "../components/AboutPreview";
import ServicesTime from "../components/ServicesTime";
import SundayMinistries from "../components/SundayMinistries";

const Home = () => {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <main className="relative">
      <Hero />
      <WordWorship />
      <AboutPreview />
      <ServicesTime />
      <SundayMinistries />

      {/* Back To Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          aria-label="Back to top"
          title="Back to top"
          className="
            fixed
            bottom-6
            right-6
            z-50
            flex
            h-12
            w-12
            items-center
            justify-center
            rounded-full
            bg-[#D4AF37]
            text-[#020817]
            shadow-lg
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#E5C158]
            hover:shadow-xl
            focus:outline-none
            focus:ring-2
            focus:ring-[#D4AF37]
            focus:ring-offset-2
          "
        >
          <FiArrowUp size={20} />
        </button>
      )}

    </main>
  );
};

export default Home;

