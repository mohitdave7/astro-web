"use client";
import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { ConnectButton } from "@rainbow-me/rainbowkit"; // ✅ make sure rainbowkit is installed

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const menus = [
    {
      title: "Horoscope",
      link: "#",
      submenus: [
        { title: "Daily Horoscope", link: "/daily" },
        { title: "Weekly Horoscope", link: "/weekly" },
        { title: "Monthly Horoscope", link: "/monthly" },
      ],
    },
    {
      title: "Zodiac Signs",
      link: "#",
      submenus: [
        { title: "Aries (♈)", link: "/aries" },
        { title: "Taurus (♉)", link: "/taurus" },
        { title: "Gemini (♊)", link: "/gemini" },
      ],
    },
    {
      title: "Astrology Tools",
      link: "#",
      submenus: [
        { title: "Birth Chart", link: "/birth-chart" },
        { title: "Compatibility", link: "/compatibility" },
        { title: "Numerology", link: "/numerology" },
      ],
    },
    {
      title: "About",
      link: "/about",
      submenus: [],
    },
  ];

  return (
    <nav className="bg-gradient-to-r from-purple-800 via-indigo-900 to-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="text-2xl font-extrabold text-yellow-400">
          🔮 AstroWorld
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex space-x-8 relative">
          {menus.map((menu, index) => (
            <li
              key={index}
              className="group relative"
              onMouseEnter={() => setActiveMenu(menu.title)}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <button className="flex items-center gap-1 font-semibold hover:text-yellow-400 transition">
                {menu.title}
                {menu.submenus.length > 0 && (
                  <span className="ml-1">▼</span>
                )}
              </button>

              {/* Dropdown */}
              {menu.submenus.length > 0 && activeMenu === menu.title && (
                <ul className="absolute left-0 mt-2 w-48 bg-white text-black rounded-lg shadow-lg opacity-100 transform scale-100 transition-all duration-300 z-50">
                  {menu.submenus.map((sub, i) => (
                    <li key={i}>
                      <Link
                        href={sub.link}
                        className="block px-4 py-2 hover:bg-yellow-300 hover:text-black transition"
                      >
                        {sub.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>

        {/* Wallet Connect (Desktop) */}
        <div className="hidden md:block">
          <ConnectButton showBalance={false} chainStatus="icon" />
        </div>

        {/* Mobile Button */}
        <button
          className="md:hidden text-white"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="md:hidden bg-purple-950 px-6 py-4 space-y-4">
          {menus.map((menu, index) => (
            <div key={index} className="mb-3">
              <button
                className="flex justify-between items-center w-full text-left font-semibold text-white hover:text-yellow-400"
                onClick={() =>
                  setActiveMenu(activeMenu === menu.title ? null : menu.title)
                }
              >
                {menu.title}
                {menu.submenus.length > 0 && (
                  <span>{activeMenu === menu.title ? "▲" : "▼"}</span>
                )}
              </button>
              {menu.submenus.length > 0 && activeMenu === menu.title && (
                <ul className="mt-2 pl-4 space-y-2">
                  {menu.submenus.map((sub, i) => (
                    <li key={i}>
                      <Link
                        href={sub.link}
                        className="block hover:text-yellow-400 transition"
                      >
                        {sub.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Wallet Connect (Mobile) */}
          <div className="mt-4">
            <ConnectButton showBalance={false} chainStatus="icon" />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
