"use client";

import { useState } from "react";
import Image from "next/image";
import { technology } from "@/lib/data";

export default function TechnologyPage() {
  const [activeTechIndex, setActiveTechIndex] = useState(0);

  const currentTech = technology[activeTechIndex];

  return (
    <main className="min-h-screen w-full pt-32 pb-20 lg:pt-48 bg-[url('/assets/technology/background-technology-desktop.jpg')] bg-cover bg-center">
      <div className="w-full">
        <h1 className="font-barlow-condensed text-xl md:text-2xl uppercase tracking-[4.72px] text-center md:text-left md:pl-10 lg:pl-40">
          <span className="font-bold opacity-25 mr-4">03</span> Space launch 101
        </h1>

        <div className="flex flex-col lg:flex-row items-center gap-8 lg:gap-20 mt-12 lg:mt-24 lg:pl-40">
          {/* Image Container */}
          <div className="w-full lg:w-auto lg:order-3">
            {/* Landscape image for mobile/tablet */}
            <div className="relative w-full h-48 md:h-80 lg:hidden">
              <Image
                src={currentTech.images.landscape}
                alt={currentTech.name}
                fill
                style={{ objectFit: "cover" }}
              />
            </div>
            {/* Portrait image for desktop */}
            <div className="hidden relative w-[515px] h-[527px] lg:block">
              <Image
                src={currentTech.images.portrait}
                alt={currentTech.name}
                fill
                style={{ objectFit: "contain" }}
              />
            </div>
          </div>

          {/* Numbered Indicators */}
          <div className="flex lg:flex-col justify-center space-x-4 lg:space-x-0 lg:space-y-8 lg:order-1 mt-8 md:mt-12 lg:mt-0">
            {technology.map((_tech, index) => (
              <button
                key={index}
                onClick={() => setActiveTechIndex(index)}
                className={`w-12 h-12 md:w-16 md:h-16 rounded-full font-bellefair text-xl md:text-2xl border border-white/25 transition-colors ${
                  activeTechIndex === index
                    ? "bg-white text-black"
                    : "bg-transparent text-white hover:border-white"
                }`}
              >
                {index + 1}
              </button>
            ))}
          </div>

          {/* Text Content */}
          <div className="text-center lg:text-left lg:order-2 px-6 md:px-0 mt-6 md:mt-8 lg:mt-0">
            <h2 className="font-barlow-condensed uppercase text-brand-light tracking-[2.7px]">
              The Terminology…
            </h2>
            <p className="font-bellefair uppercase text-3xl md:text-5xl my-4">
              {currentTech.name}
            </p>
            <p className="text-brand-light max-w-md mx-auto lg:mx-0">
              {currentTech.description}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
