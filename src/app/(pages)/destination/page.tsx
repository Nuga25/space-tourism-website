"use client";

import { useState } from "react";
import Image from "next/image";
import { destinations } from "@/lib/data";

export default function DestinationPage() {
  // State to track the currently selected destination (index of the array)
  const [activeDestinationIndex, setActiveDestinationIndex] = useState(0);

  const currentDestination = destinations[activeDestinationIndex];

  return (
    <main className="min-h-screen pt-32 lg:pt-48 bg-[url('/assets/destination/background-destination-desktop.jpg')] bg-cover bg-center">
      <div className="container mx-auto px-6">
        <h1 className="font-barlow-condensed text-xl md:text-2xl uppercase tracking-[4.72px] text-center md:text-left">
          <span className="font-bold opacity-25 mr-4">01</span> Pick your
          destination
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-32 mt-12 lg:mt-24 items-center">
          {/* Left Side: Planet Image */}
          <div className="flex justify-center">
            <Image
              src={currentDestination.images.png}
              alt={`Image of ${currentDestination.name}`}
              width={445}
              height={445}
              className="w-1/2 md:w-3/4 lg:w-full max-w-md"
            />
          </div>

          {/* Right Side: Tabs and Content */}
          <div className="text-center lg:text-left">
            {/* Tab Navigation */}
            <nav className="font-barlow-condensed tracking-[2.7px]">
              {destinations.map((dest, index) => (
                <button
                  key={dest.name}
                  onClick={() => setActiveDestinationIndex(index)}
                  className={`uppercase pb-2 mx-3 border-b-2 transition-colors ${
                    activeDestinationIndex === index
                      ? "border-white text-white"
                      : "border-transparent text-brand-light hover:border-white/50"
                  }`}
                >
                  {dest.name}
                </button>
              ))}
            </nav>

            {/* Content */}
            <div className="mt-8">
              <h2 className="font-bellefair text-6xl md:text-8xl uppercase">
                {currentDestination.name}
              </h2>
              <p className="text-brand-light mt-4 max-w-md mx-auto lg:mx-0">
                {currentDestination.description}
              </p>
              <hr className="my-12 border-white/20" />
              <div className="flex flex-col md:flex-row justify-center lg:justify-start gap-12">
                <div>
                  <h3 className="font-barlow-condensed text-brand-light tracking-[2.36px]">
                    AVG. DISTANCE
                  </h3>
                  <p className="font-bellefair text-3xl uppercase">
                    {currentDestination.distance}
                  </p>
                </div>
                <div>
                  <h3 className="font-barlow-condensed text-brand-light tracking-[2.36px]">
                    EST. TRAVEL TIME
                  </h3>
                  <p className="font-bellefair text-3xl uppercase">
                    {currentDestination.travel}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
