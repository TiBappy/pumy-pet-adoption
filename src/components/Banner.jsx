"use client";

import Image from "next/image";

import {
  FaDog,
  FaCat,
  FaPaw,
  FaHome,
  FaSearch,
} from "react-icons/fa";

export default function Banner() {
  const categories = [
    {
      id: 1,
      title: "Dogs",
      icon: <FaDog />,
    },
    {
      id: 2,
      title: "Cats",
      icon: <FaCat />,
    },
    {
      id: 3,
      title: "Other Animals",
      icon: <FaPaw />,
      active: true,
    },
    {
      id: 4,
      title: "Shelters & Rescues",
      icon: <FaHome />,
    },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#f3f1f4]">
      
      {/* HERO SECTION */}
      <div className="relative h-[620px] w-full md:h-[680px] lg:h-[720px]">
        
        {/* BACKGROUND IMAGE */}
        <Image
          src="/banner.jpg"
          alt="Pet Banner"
          fill
          priority
          className="object-cover"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-black/35"></div>

        {/* PURPLE BOTTOM BORDER */}
        <div className="absolute bottom-0 left-0 h-[6px] w-full bg-[#6a00d4]"></div>

        {/* CONTENT */}
        <div className="relative z-20 flex h-full flex-col items-center px-4 pt-10 text-center md:px-8 lg:px-12">
          
          {/* SEARCH BAR */}
          <div className="mt-4 flex w-full max-w-4xl flex-col overflow-hidden rounded-lg bg-white shadow-2xl md:mt-8 md:h-[68px] md:flex-row">
            
            {/* SEARCH INPUT */}
            <div className="flex flex-1 items-center">
              <input
                type="text"
                placeholder="Search terrier, kitten, etc."
                className="h-16 w-full px-5 text-sm text-gray-700 outline-none md:text-lg"
              />
            </div>

            {/* LOCATION INPUT */}
            <div className="flex flex-1 items-center border-t border-gray-200 md:border-l md:border-t-0">
              <input
                type="text"
                placeholder="Dhaka, C"
                className="h-16 w-full px-5 text-sm text-gray-700 outline-none md:text-lg"
              />
            </div>

            {/* SEARCH BUTTON */}
            <button className="flex h-16 items-center justify-center bg-[#6a00d4] px-6 text-white transition hover:bg-[#5700ad]">
              <FaSearch className="text-xl" />
            </button>
          </div>

          {/* TITLE */}
          <h1 className="mt-16 max-w-6xl text-4xl font-light leading-tight text-white sm:text-5xl md:mt-20 md:text-6xl lg:text-7xl">
            Find your New Best Friend and Adopt a Pet with Petfinder
          </h1>

          {/* SUBTITLE */}
          <p className="mt-4 max-w-3xl text-sm font-semibold text-white sm:text-base md:text-xl">
            Browse pets from our network of over 14,500 shelters and rescues.
          </p>
        </div>

        {/* FLOATING CATEGORY CARDS */}
        <div className="absolute bottom-[-130px] left-1/2 z-50 flex w-full max-w-6xl -translate-x-1/2 flex-wrap items-center justify-center gap-4 px-4 md:gap-6">
          
          {categories.map((item) => (
            <div
              key={item.id}
              className={`group flex h-[170px] w-[160px] cursor-pointer flex-col items-center justify-center rounded-xl bg-white shadow-xl transition duration-300 hover:-translate-y-2 hover:shadow-2xl md:h-[185px] md:w-[190px]
              
              ${
                item.active
                  ? "border-2 border-[#6a00d4]"
                  : "border border-gray-200"
              }
              `}
            >
              
              {/* ICON */}
              <div className="text-6xl text-[#6a00d4] transition group-hover:scale-110 md:text-7xl">
                {item.icon}
              </div>

              {/* TITLE */}
              <h3 className="mt-5 text-center text-sm font-medium text-gray-700 md:text-lg">
                {item.title}
              </h3>
            </div>
          ))}
        </div>
      </div>

      {/* EXTRA SPACE FOR FLOATING CARDS */}
      <div className="h-[220px] md:h-[180px]"></div>
    </section>
  );
}