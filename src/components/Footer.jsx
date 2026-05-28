"use client";

import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaYoutube,
  FaPinterestP,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full">
      
      {/* TOP FOOTER */}
      <div className="bg-[#6a00d4] px-6 py-14 text-white md:px-12 lg:px-16">
        
        {/* GRID SECTION */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          
          {/* COLUMN 1 */}
          <div>
            <h1 className="mb-6 text-4xl font-extrabold">
              petfinder
            </h1>

            <h2 className="mb-4 text-sm font-bold uppercase">
              Resources
            </h2>

            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link href="/">FAQs</Link>
              </li>

              <li>
                <Link href="/">Mobile App Download</Link>
              </li>

              <li>
                <Link href="/">News Center</Link>
              </li>

              <li>
                <Link href="/">Put Petfinder On Your Site</Link>
              </li>

              <li>
                <Link href="/">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 2 */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase">
              Adopt Or Get Involved
            </h2>

            <ul className="space-y-3 text-sm font-medium">
              <li>
                <Link href="/">All Adopt Or Get Involved</Link>
              </li>

              <li>
                <Link href="/">Adopting Pets</Link>
              </li>

              <li>
                <Link href="/">Animal Shelters & Rescues</Link>
              </li>

              <li>
                <Link href="/">Other Types of Pets</Link>
              </li>
            </ul>
          </div>

          {/* COLUMN 3 */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase">
              About Dogs & Puppies
            </h2>

            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/">All About Dogs & Puppies</Link></li>
              <li><Link href="/">Dog Adoption</Link></li>
              <li><Link href="/">Dog Breeds</Link></li>
              <li><Link href="/">Feeding Your Dog</Link></li>
              <li><Link href="/">Dog Behavior</Link></li>
              <li><Link href="/">Dog Health & Wellness</Link></li>
              <li><Link href="/">Dog Training</Link></li>
              <li><Link href="/">Other Dog Information</Link></li>
            </ul>
          </div>

          {/* COLUMN 4 */}
          <div>
            <h2 className="mb-4 text-sm font-bold uppercase">
              About Cats & Kittens
            </h2>

            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="/">All About Cats & Kittens</Link></li>
              <li><Link href="/">Cat Adoption</Link></li>
              <li><Link href="/">Cat Breeds</Link></li>
              <li><Link href="/">Feeding Your Cat</Link></li>
              <li><Link href="/">Cat Behavior</Link></li>
              <li><Link href="/">Cat Health & Wellness</Link></li>
              <li><Link href="/">Cat Training</Link></li>
              <li><Link href="/">Other Cat Information</Link></li>
            </ul>
          </div>
        </div>

        {/* MIDDLE LINKS */}
        <div className="mt-14 border-t border-white/20 pt-8 text-center text-xs font-medium leading-7 text-white/90">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/">Shelter & Rescue Registration</Link>
            <span>|</span>

            <Link href="/">Sitemap</Link>
            <span>|</span>

            <Link href="/">Terms of Service</Link>
            <span>|</span>

            <Link href="/">Notice at Collection</Link>
            <span>|</span>

            <Link href="/">Privacy Policy</Link>
            <span>|</span>

            <Link href="/">Accessibility</Link>
            <span>|</span>

            <Link href="/">Cookie Policy</Link>
            <span>|</span>

            <Link href="/">Your Privacy Choices</Link>
          </div>
        </div>
      </div>

      {/* BOTTOM FOOTER */}
      <div className="flex flex-col items-center justify-between gap-6 bg-[#2a004f] px-6 py-6 text-white md:flex-row md:px-12 lg:px-16">
        
        {/* COPYRIGHT */}
        <div className="flex flex-col items-center gap-3 text-center md:flex-row md:text-left">
          
          {/* SMALL ICON */}
          <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-green-700 text-lg">
            🐾
          </div>

          <p className="text-sm font-medium text-white/90">
            ©2026 Petfinder.com &nbsp; All trademarks are owned by Société des
            Produits Nestlé S.A., or used with permission.
          </p>
        </div>

        {/* SOCIAL ICONS */}
        <div className="flex items-center gap-6 text-xl">
          
          <Link
            href="/"
            className="transition hover:scale-110 hover:text-white/70"
          >
            <FaFacebookF />
          </Link>

          <Link
            href="/"
            className="transition hover:scale-110 hover:text-white/70"
          >
            <FaTwitter />
          </Link>

          <Link
            href="/"
            className="transition hover:scale-110 hover:text-white/70"
          >
            <FaInstagram />
          </Link>

          <Link
            href="/"
            className="transition hover:scale-110 hover:text-white/70"
          >
            <FaYoutube />
          </Link>

          <Link
            href="/"
            className="transition hover:scale-110 hover:text-white/70"
          >
            <FaPinterestP />
          </Link>
        </div>
      </div>
    </footer>
  );
}