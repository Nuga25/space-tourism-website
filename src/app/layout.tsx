import type { Metadata } from "next";
import { Bellefair, Barlow_Condensed } from "next/font/google";
import "./globals.css";

import Header from "./components/layout/Header";
// Setup custom fonts from Google Fonts
const bellefair = Bellefair({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-bellefair",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-barlow-condensed",
});

export const metadata: Metadata = {
  title: "Space Tourism Website",
  description: "A multi-page space tourism website built with Next.js",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${bellefair.variable} ${barlowCondensed.variable} bg-black text-white font-sans`}
      >
        <Header />
        {children}
      </body>
    </html>
  );
}
