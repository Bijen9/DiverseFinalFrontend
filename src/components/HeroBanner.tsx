"use client";

import React from "react";
import herobanner from "../components/assets/herobanner.png";
import Image from "next/image";
import { CornerDownLeft } from "lucide-react";

interface HeroBannerProps {
  backgroundImage: string;
  mainHeading: string;
  midHeading: string;
  subHeading: string;
  buttonText: string;
  buttonLink: string;
}

const HeroBanner: React.FC<HeroBannerProps> = ({
  backgroundImage,
  mainHeading,
  midHeading,
  subHeading,
  buttonText,
  buttonLink,
}) => {
  return (
    <div className="py-7 px-2 md:px-2 lg:px-3 w-full max-w-[87vw] mx-auto">
      <div className="relative w-full mx-auto h-[400px] sm:h-[500px] md:h-[600px] rounded-xl overflow-hidden flex items-center">
        {/* Background Image */}
        <Image
          src={herobanner}
          alt="Hero Banner"
          fill
          className="object-cover object-center"
          priority
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-transparent z-10"></div>

        {/* Content */}
        <div className="relative z-20 px-4 sm:px-6 md:px-8">
          <div className="text-2xl sm:text-3xl max-w-4xl md:text-4xl lg:text-5xl font-bold font-body text-white leading-tight flex flex-col space-y-2 mb-14">
            {mainHeading.split("\n").map((line, idx) => (
              <span key={idx}>{line}</span>
            ))}
          </div>

          <div className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-body text-white mt-14">
            {midHeading}
          </div>

          <p className="text-sm sm:text-base md:text-lg text-gray-200 mt-14 mb-6 opacity-90">
            {subHeading}
          </p>

          <a
            href={buttonLink}
            className="inline-flex items-center gap-2 bg-green-500 text-white font-medium py-2 px-6 sm:py-3 sm:px-8 rounded-md hover:bg-green-600 transition-colors duration-300"
          >
            {buttonText}
          </a>
        </div>
      </div>
    </div>
  );
};

export default function HeroBannerWrapper() {
  return (
    <HeroBanner
      backgroundImage="https://activeadventures.com/assets/Albums/South-America/Jaguar/Inca-Trail-2nd__ScaleMaxWidthWzYwMF0.-day.jpg"
      mainHeading="Join us. Celebrate with us. Let's keep "
      midHeading="the Nepali spirit alive together."
      subHeading="For the community. From the heart."
      buttonText="Explore Events"
      buttonLink="/events"
    />
  );
}