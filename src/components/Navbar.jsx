"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

import { IoIosHeart } from "react-icons/io";
import { FaUser } from "react-icons/fa";
import { FaChevronDown } from "react-icons/fa6";
import { HiMenuAlt3 } from "react-icons/hi";
import { IoClose } from "react-icons/io5";
import { MdDarkMode, MdLightMode } from "react-icons/md";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // DARK MODE TOGGLE
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-[#f6f4f7] transition dark:border-white/10 dark:bg-[#111111]">
      <nav className="mx-auto flex h-20 items-center justify-between px-4 md:px-8 lg:px-14">
        
        {/* LEFT SIDE */}
        <div className="flex items-center gap-10">
          
          {/* LOGO */}
          <Link href="/" className="flex items-center">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#5f19c8]">
              petfinder
            </h1>
          </Link>

          {/* DESKTOP NAV LINKS */}
          <div className="hidden items-center gap-10 lg:flex">
            
            <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#3d3442] transition hover:text-[#5f19c8] dark:text-white">
              Find a Pet
              <FaChevronDown className="text-xs" />
            </button>

            <button className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#3d3442] transition hover:text-[#5f19c8] dark:text-white">
              All About Pets
              <FaChevronDown className="text-xs" />
            </button>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex items-center">
          
          {/* DARK MODE TOGGLE */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="mr-3 rounded-full p-2 transition hover:bg-black/5 dark:hover:bg-white/10"
          >
            {darkMode ? (
              <MdLightMode className="text-2xl text-yellow-400" />
            ) : (
              <MdDarkMode className="text-2xl text-[#3d3442]" />
            )}
          </button>

          {/* FAVORITE */}
          <button className="hidden px-4 text-[#4d4453] transition hover:text-[#5f19c8] md:flex dark:text-white">
            <IoIosHeart className="text-2xl" />
          </button>

          {/* VERTICAL DIVIDER */}
          <div className="hidden h-8 w-[1px] bg-gray-300 md:block dark:bg-white/20"></div>

          {/* SIGN IN BUTTON */}
          <Link
            href="/signin"
            className="ml-4 flex items-center gap-2 rounded-full bg-[#5f19c8] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white shadow-md transition hover:bg-[#4d14a8]"
          >
            <FaUser />
            <span className="hidden sm:block">Sign In</span>
          </Link>

          {/* MOBILE MENU BUTTON */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="ml-3 flex lg:hidden"
          >
            {menuOpen ? (
              <IoClose className="text-3xl text-black dark:text-white" />
            ) : (
              <HiMenuAlt3 className="text-3xl text-black dark:text-white" />
            )}
          </button>
        </div>
      </nav>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="border-t border-gray-200 bg-white px-5 py-5 dark:border-white/10 dark:bg-[#111111] lg:hidden">
          <div className="flex flex-col gap-5">
            
            <button className="flex items-center justify-between text-sm font-bold uppercase tracking-wide text-[#3d3442] dark:text-white">
              Find a Pet
              <FaChevronDown className="text-xs" />
            </button>

            <button className="flex items-center justify-between text-sm font-bold uppercase tracking-wide text-[#3d3442] dark:text-white">
              All About Pets
              <FaChevronDown className="text-xs" />
            </button>

            <button className="flex items-center gap-3 text-sm font-bold uppercase tracking-wide text-[#3d3442] dark:text-white">
              <IoIosHeart className="text-xl" />
              Favorites
            </button>
          </div>
        </div>
      )}
    </header>
  );
}