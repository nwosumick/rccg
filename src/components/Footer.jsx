import React from "react";
import { NavLink } from "react-router-dom";
import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
  FiArrowRight,
  FiHeart,
} from "react-icons/fi";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
} from "react-icons/fa";

import logo from "../assets/Images/logo.jpg";

const Footer = () => {
  const year = new Date().getFullYear();

  const linkClass =
    "group inline-flex items-center gap-2 text-sm text-gray-400 transition duration-300 hover:text-[#D4AF37]";

  return (
    <footer className="bg-[#020817] text-white">

      {/* =====================================================
          MAIN FOOTER
      ====================================================== */}

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">

        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">

          {/* =================================================
              CHURCH INFO
          ================================================== */}

          <div>

            <div className="flex items-center gap-4">

              <img
                src={logo}
                alt="RCCG Divine Assembly"
                className="h-16 w-16 rounded-full object-cover ring-2 ring-[#D4AF37]/30"
              />

              <div>
                <h2 className="font-didot text-2xl text-white">
                  Divine Assembly
                </h2>

                <p className="mt-1 text-sm text-[#D4AF37]">
                  Raising Disciples, Transforming Lives
                </p>
              </div>

            </div>

            <p className="mt-6 max-w-md text-sm leading-7 text-gray-400">
              Welcome to RCCG Divine Assembly, a Christ-centered church
              where people encounter God's presence, grow in faith,
              and build meaningful relationships through worship,
              prayer, and the teaching of God's Word.
            </p>

            {/* Social Media */}

            <div className="mt-7 flex gap-3">

              <a
                href="https://www.facebook.com/DivineAssemblyICBase1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#020817]"
              >
                <FaFacebookF size={15} />
              </a>

              <a
                href="https://www.instagram.com/divineassembly_cbase1/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#020817]"
              >
                <FaInstagram size={16} />
              </a>

              <a
                href="https://www.youtube.com/@rccgdivineassembly405"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#020817]"
              >
                <FaYoutube size={17} />
              </a>

              <a
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-gray-300 transition duration-300 hover:border-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#020817]"
              >
                <FaTiktok size={15} />
              </a>

            </div>

          </div>


          {/* =================================================
              QUICK LINKS
          ================================================== */}

          <div>

            <h3 className="font-didot text-xl text-[#D4AF37]">
              Quick Links
            </h3>

            <ul className="mt-7 space-y-4">

              <li>
                <NavLink to="/" className={linkClass}>
                  Home
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

              <li>
                <NavLink to="/about" className={linkClass}>
                  About Us
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

              <li>
                <NavLink to="/ministries" className={linkClass}>
                  Ministries
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

              <li>
                <NavLink to="/sermons" className={linkClass}>
                  Sermons
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

              <li>
                <NavLink to="/events" className={linkClass}>
                  Events
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

              <li>
                <NavLink to="/give" className={linkClass}>
                  Give
                  <FiArrowRight
                    size={14}
                    className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </NavLink>
              </li>

            </ul>

          </div>


          {/* =================================================
              CONNECT
          ================================================== */}

          <div>

            <h3 className="font-didot text-xl text-[#D4AF37]">
              Connect
            </h3>

            <p className="mt-6 text-sm leading-6 text-gray-400">
              We'd love to connect with you. Reach out, plan your visit,
              or send us a prayer request.
            </p>

            <div className="mt-7 space-y-4">

              {/* Prayer Request */}
              <NavLink
                to="/Prayer"
                className="group flex items-center gap-3 rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/5 p-4 transition duration-300 hover:border-[#D4AF37]/50 hover:bg-[#D4AF37]/10"
              >

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#D4AF37] text-[#020817]">
                  <FiHeart size={18} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-white">
                    Prayer Request
                  </p>

                  <p className="mt-0.5 text-xs text-gray-400">
                    We'd love to pray with you
                  </p>
                </div>

                <FiArrowRight
                  size={16}
                  className="ml-auto text-[#D4AF37] transition group-hover:translate-x-1"
                />

              </NavLink>


              {/* Plan Your Visit */}

              <NavLink
                to="/visit"
                className={linkClass}
              >
                Plan Your Visit
                <FiArrowRight
                  size={14}
                  className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </NavLink>


              {/* Contact */}

              <NavLink
                to="/contact"
                className={linkClass}
              >
                Contact Us
                <FiArrowRight
                  size={14}
                  className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </NavLink>


              {/* Watch Live */}

              <NavLink
                to="/live"
                className={linkClass}
              >
                Watch Live
                <FiArrowRight
                  size={14}
                  className="opacity-0 transition group-hover:translate-x-1 group-hover:opacity-100"
                />
              </NavLink>

              {/* Bible Reading Plan */}

              <NavLink
                to="/bible-plan"
                className="text-gray-400 transition hover:text-[#D4AF37]"
              >
                Bible Reading Plan

                <FiArrowRight size={14} className="inline-flex opacity-0 transition hover:translate-x-1 hover:opacity-100" />
              </NavLink>

            </div>

          </div>


          {/* =================================================
              SERVICE TIMES & CONTACT
          ================================================== */}

          <div>

            <h3 className="font-didot text-xl text-[#D4AF37]">
              Service Times
            </h3>

            <div className="mt-7 space-y-5">

              {/* Sunday */}

              <div className="flex gap-3">

                <FiClock className="mt-1 shrink-0 text-[#D4AF37]" />

                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Sunday Worship
                  </h4>

                  <p className="mt-1 text-sm text-gray-400">
                    7:00 AM - 12:00 PM
                  </p>
                </div>

              </div>


              {/* Tuesday */}

              <div className="flex gap-3">

                <FiClock className="mt-1 shrink-0 text-[#D4AF37]" />

                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Tuesday Bible Study
                  </h4>

                  <p className="mt-1 text-sm text-gray-400">
                    6:00 PM
                  </p>
                </div>

              </div>


              {/* Thursday */}

              <div className="flex gap-3">

                <FiClock className="mt-1 shrink-0 text-[#D4AF37]" />

                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Thursday Prayer
                  </h4>

                  <p className="mt-1 text-sm text-gray-400">
                    6:00 PM
                  </p>
                </div>

              </div>

            </div>


            {/* Contact Information */}

            <div className="mt-8 border-t border-white/10 pt-7">

              <div className="space-y-4">

                <div className="flex gap-3">

                  <FiMapPin className="mt-1 shrink-0 text-[#D4AF37]" />

                  <p className="text-sm leading-6 text-gray-400">
                    3 Olatunde Kushimo Street,
                    <br />
                    Alapere, Ketu,
                    <br />
                    Lagos, Nigeria
                  </p>

                </div>


                <div className="flex items-center gap-3">

                  <FiPhone className="shrink-0 text-[#D4AF37]" />

                  <p className="text-sm text-gray-400">
                    +234 805 471 9726
                  </p>

                </div>


                <div className="flex items-center gap-3">

                  <FiMail className="shrink-0 text-[#D4AF37]" />

                  <p className="break-all text-sm text-gray-400">
                    info@rccgdivineassembly.org
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          BOTTOM BAR
      ====================================================== */}

      <div className="border-t border-white/10">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-center md:flex-row md:text-left lg:px-8">

          <p className="text-sm text-gray-500">
            © {year} RCCG Divine Assembly. All Rights Reserved.
          </p>

          <p className="text-sm text-gray-500">
            Raising Disciples • Transforming Lives
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;

