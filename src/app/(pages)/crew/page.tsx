"use client";

import { useState } from "react";
import Image from "next/image";
import { crew } from "@/lib/data";

export default function CrewPage() {
  const [activeCrewIndex, setActiveCrewIndex] = useState(0);

  const currentCrewMember = crew[activeCrewIndex];

  return (
    <main className="min-h-screen pt-32 lg:pt-48 bg-[url('/assets/crew/background-crew-desktop.jpg')] bg-cover bg-center text-center md:text-left">
      <div className="container mx-auto px-6">
        <h1 className="font-barlow-condensed text-xl md:text-2xl uppercase tracking-[4.72px]">
          <span className="font-bold opacity-25 mr-4">02</span> Meet your crew
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-16 mt-12 lg:mt-16 items-center">
          {/* Left Side: Content and Dots */}
          <div className="md:order-1 flex flex-col justify-between">
            {/* Text Content */}
            <div>
              <h2 className="font-bellefair uppercase text-2xl md:text-4xl text-white/50">
                {currentCrewMember.role}
              </h2>
              <p className="font-bellefair uppercase text-4xl md:text-5xl my-4">
                {currentCrewMember.name}
              </p>
              <p className="text-brand-light max-w-md mx-auto md:mx-0">
                {currentCrewMember.bio}
              </p>
            </div>

            {/* Dot Indicators */}
            <div className="flex justify-center md:justify-start space-x-4 mt-32 md:mt-12">
              {crew.map((_member, index) => (
                <button
                  key={index}
                  onClick={() => setActiveCrewIndex(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    activeCrewIndex === index
                      ? "bg-white"
                      : "bg-white/25 hover:bg-white/50"
                  }`}
                  aria-label={`View crew member ${index + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Right Side: Crew Image */}
          <div className="md:order-2 flex justify-center items-end">
            <div
              className="relative w-full h-80 md:h-[500px] lg:h-[600px] 
               after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 
               after:h-1/3 after:bg-gradient-to-t from-brand-dark to-transparent"
            >
              <Image
                src={currentCrewMember.images.png}
                alt={`Image of ${currentCrewMember.name}`}
                fill
                style={{ objectFit: "contain", objectPosition: "bottom" }}
              />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
