import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiMenu,
  FiX,
  FiSun,
  FiMoon,
  FiPlayCircle,
} from "react-icons/fi";
import logo from "../assets/Images/logo.jpg";
import { useEffect } from "react";

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => {
    setDarkMode((prev) => !prev);
  };

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    // { name: "MISSION", path: "/mission" },
    { name: "EVENTS", path: "/events" },
    { name: "SERMONS", path: "/sermons" },
    { name: "GALLERY", path: "/gallery" },
    { name: "GIVE", path: "/give" },
    { name: "CONTACT", path: "/contact" },
  ];

  const navigate = useNavigate();

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [menu, setMenu] = useState(false);

  const handleSearch = (e) => {
    e.preventDefault();

    const term = searchTerm.trim();

    if (!term) {
      navigate("/search");
    } else {
      navigate(`/search?query=${encodeURIComponent(term)}`);
    }

    setSearchOpen(false);
    setSearchTerm("");
    setMenu(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-[#071628]/95 via-[#0E2745]/80 to-transparent backdrop-blur-lg">
      <nav className="mx-auto max-w-7xl h-20 lg:h-24 flex items-center justify-between px-5 lg:px-8">
        {/* Logo */}

        <NavLink
          to="/"
          onClick={() => setMenu(false)}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="RCCG Divine Assembly"
            className="w-9 h-9 mt-5 inline-block md:-ml-5 sm:h-10 sm:w-10 md:w-12 md:h-12 lg:w-14 lg:h-14 rounded-full object-cover"
          />
          <div className="flex flex-col mt-5">
            <h1 className="font-didot text-base sm:text-lg md:text-2xl lg:text-[20px] font-semibold text-white">
              RCCG Divine Assembly
            </h1>


          </div>
        </NavLink>

        {/* Desktop Navigation */}

        <div className="hidden lg:flex items-center gap-10 ">
          {navLinks.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `relative text-sm tracking-[3px] font-light transition-all duration-300 after:absolute after:left-0 after:-bottom-2 after:h-[2px] after:bg-[#D4AF37] after:transition-all after:duration-300 ${isActive
                  ? "text-[#D4AF37] after:w-full"
                  : "text-white after:w-0 hover:text-[#D4AF37] hover:after:w-full"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        {/* Desktop Search */}

        <div className="hidden lg:ml-5 lg:flex items-center">
          {/* <form
            onSubmit={handleSearch}
            className={`flex items-center overflow-hidden rounded-2xl bg-white/5  border border-white/10 backdrop-blur-xl  focus-within:border-[#D4AF37] transition-all duration-300 ${
              searchOpen
                ? "w-64 border-[#102B4C]/60 bg-white/10 backdrop-blur-md"
                : "w-11 border-transparent"
            }`}
          >
            {searchOpen && (
              <input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search..."
                className="w-full bg-transparent px-4 py-2 text-sm text-white placeholder:text-gray-300/70 outline-none"
              />
            )}

            <button
              type="button"
              onClick={() => {
                if (searchOpen) {
                  handleSearch({ preventDefault: () => {} });
                } else {
                  setSearchOpen(true);
                }
              }}
              className="flex h-11 w-11 items-center justify-center text-white hover:text-[#D4AF37]"
            >
              <FiSearch size={18} />
            </button>
          </form> */}

          {/* Theme */}
          {/* <button
            onClick={toggleTheme}
             className="ml-3 flex items-center justify-center w-11 h-11 rounded-full bg-[#102B4C]/60 border border-[#D4AF37]/25 backdrop-blur-xl text-white hover:bg-[#16365F] hover:border-[#D4AF37] hover:scale-105 transition-all duration-300 shadow-lg shadow-black/20"
          >
             {darkMode ? <FiSun /> : <FiMoon />} 
          </button> */}

          <NavLink
            to="/live"
            onClick={() => setMenu(false)}
            className="ml-9 whitespace-nowrap rounded-2xl border border-[#D4AF37] px-4 py-2 text-sm  text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-black"
          >
            WATCH LIVE
            <FiPlayCircle
              size={18}
              className="inline-block whitespace-nowrap ml-3"
            />
          </NavLink>
        </div>

        {/* Mobile Menu Button */}

        <button
          onClick={() => setMenu(!menu)}
          className="lg:hidden flex items-center justify-center w-11 h-11 rounded-full bg-[#102B4C]/60 border border-[#D4AF37]/20  backdrop-blur-xl text-white hover:border-[#D4AF37] transition-all duration-300"
        >
          {menu ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}

      <div
        className={`lg:hidden overflow-hidden transition-all duration-500 ${menu ? "max-h-screen" : "max-h-0"
          }`}
      >
        <div className=" bg-gradient-to-b from-[#071628]/95 via-[#0E2745]/95 to-[#16365F]/95 backdrop-blur-2xl border-t border-[#D4AF37]/15">
          <div className="flex flex-col px-6 py-8 space-y-3">
            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenu(false)}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-xl px-4 py-3 text-base tracking-[0.18em] transition-all duration-300 ${isActive
                    ? "bg-[#D4AF37]/10 text-[#D4AF37]"
                    : "text-white hover:bg-white/5 hover:text-[#D4AF37]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}

            <form onSubmit={handleSearch} className="mt-6">
              <div className="flex items-center rounded-full border bg-[#102B4C]/70  border-[#D4AF37]/25 backdrop-blur-xl shadow-lg shadow-black/20">
                <input
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search..."
                  className="flex-1 bg-transparent px-5 py-3 text-white outline-none placeholder:text-gray-400"
                />

                <button className="px-5 text-white hover:text-[#D4AF37]">
                  <FiSearch />
                </button>
              </div>
            </form>

            <div className="mt-6 flex items-center gap-4">
              {/* Theme Button */}
              {/* <button
                onClick={toggleTheme}
                className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D4AF37]/30 bg-[#16365F] text-white transition-all duration-300 hover:scale-105 hover:border-[#D4AF37] hover:bg-[#1D4B7D]"
              >
                {darkMode ? <FiSun size={22} /> : <FiMoon size={22} />}
              </button> */}

              {/* Watch Live Button */}
              <NavLink
                to="/live"
                onClick={() => setMenu(false)}
                className="flex-1 mt-3 flex items-center justify-center gap-3 rounded-xl border border-[#D4AF37] bg-[#D4AF37]/10 px-5 py-3 font-medium tracking-wide text-[#D4AF37] transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#071628]"
              >
                <FiPlayCircle size={20} />
                <span>WATCH LIVE</span>
              </NavLink>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
