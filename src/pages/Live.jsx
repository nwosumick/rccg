import React from "react";
import { FiPlayCircle } from "react-icons/fi";

const Live = () => {
  return (
    <section className="min-h-screen bg-[#06111F] pt-36 pb-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <span className="uppercase tracking-[0.45em] text-[#D4AF37]">
            RCCG Divine Assembly
          </span>

          <h1 className="mt-6 font-didot text-5xl text-white md:text-6xl">
            Watch Live
          </h1>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-300">
            Join our worship services live from anywhere in the world. If we're
            not currently live, you can watch our latest messages and worship
            services below.
          </p>
        </div>

        {/* YouTube */}

        <div className="mt-16 overflow-hidden rounded-3xl shadow-2xl">
          <iframe
            className="aspect-video w-full"
            src="https://www.youtube.com/embed/live_stream?channel=UCLAbMBVnIQ4SwqO2Oz04CmA"
            title="RCCG Divine Assembly Live"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>

        {/* Buttons */}

        <div className="mt-12 flex flex-wrap justify-center gap-5">
          <a
            href="https://www.youtube.com/@rccgdivineassembly405/featured"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-[#D4AF37] px-8 py-4 font-semibold text-[#06111F] transition hover:scale-105"
          >
            Visit YouTube Channel
          </a>

          <a
            href="https://www.youtube.com/@rccgdivineassembly405/featured"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-[#D4AF37] px-8 py-4 text-[#D4AF37] transition hover:bg-[#D4AF37] hover:text-[#06111F]"
          >
            Watch Previous Services
          </a>
        </div>
      </div>
    </section>
  );
};

export default Live;
