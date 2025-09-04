"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "HOME", number: "00" },
  { href: "/destination", label: "DESTINATION", number: "01" },
  { href: "/crew", label: "CREW", number: "02" },
  { href: "/technology", label: "TECHNOLOGY", number: "03" },
];

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="absolute top-0 left-0 w-full ">
      <header className="relative flex items-center justify-between p-6 md:p-0 lg:pt-10">
        {/* Logo */}
        <div className="z-40 md:p-6 md:pl-10 lg:pl-14">
          <Image
            src="/assets/shared/logo.svg"
            alt="Space Tourism Logo"
            width={48}
            height={48}
          />
        </div>

        <div className="hidden md:hidden lg:block absolute top-[87px] right-[650px] h-[0.25px] lg:w-[37%] bg-white z-30"></div>

        {/* --- Hamburger Icon (Mobile Only) --- */}
        <button
          className="md:hidden z-50"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Image
            src="/assets/shared/icon-hamburger.svg"
            alt="Hamburger Menu Icon"
            width={24}
            height={21}
          />
        </button>

        {/* Desktop and Tablet Navigation */}
        <nav className="hidden md:block bg-white/5 backdrop-blur-xl md:w-full lg:w-auto">
          <ul className="flex items-center justify-end space-x-10 h-24 font-barlow-condensed tracking-[2.7px] md:px-10 lg:px-24">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <li key={link.href} className="h-full flex items-center">
                  <Link
                    href={link.href}
                    className={`h-full flex items-center border-b-4 ${
                      isActive ? "border-brand-white" : "border-transparent"
                    } hover:border-white/50 transition-colors`}
                  >
                    <span className="font-bold mr-2">{link.number}</span>
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </header>

      {/* --- Mobile Navigation Panel (Slides from right) --- */}
      <div
        className={`fixed top-0 right-0 h-full w-[70%] max-w-sm bg-white/5 backdrop-blur-xl z-50 transition-transform duration-300 ease-in-out md:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-end p-8">
          <button onClick={() => setIsMenuOpen(false)} aria-label="Close menu">
            <Image
              src="/assets/shared/icon-close.svg"
              alt="Close Menu Icon"
              width={20}
              height={20}
            />
          </button>
        </div>
        <nav className="mt-16">
          <ul className="flex flex-col space-y-8 pl-8 font-barlow-condensed tracking-[2.7px]">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} onClick={() => setIsMenuOpen(false)}>
                  <span className="font-bold mr-4">{link.number}</span>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}
