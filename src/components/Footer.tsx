"use client";

import Image from 'next/image';
import React from 'react';
import logo from "../components/assets/diverselogoblack.svg"
import cursiveWord from "../components/assets/cursiveText.svg"
import facebooklogo from "../components/assets/fbLogo.svg"
import instalogo from "../components/assets/instaLogo.svg"
import youtubelogo from "../components/assets/youtubelogo.svg"
import Link from "next/link";
import ktmbeesLogo from "@/public/ktmbees.svg";

const Footer: React.FC = () => {
  return (
    <div className="bg-[#F3F3F3]">
      <footer className="mt-[70px] bg-white py-8 font-sans ">
        <div className="max-w-[87vw] mx-auto px-4 sm:px-6 md:px-1 ">
          {/* Top Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-y-6 gap-x-10 w-full mb-6">
            {/* Company Info (Left Column) */}

            <div className="w-full flex flex-col items-center md:items-start text-center md:text-left">
              <div className="flex flex-col items-center md:items-start">
                <div className="md:-ml-5  md:-mt-2 -mt-3 w-[180] md:h-[180]">
                  <Image src={logo} alt="logo" height={150} width={150} />
                </div>
                <div className="w-full flex  md:justify-start mb-2 ">
                  <div className="w-[200px] md:w-[250px] ml-16 pl-1 md:ml-0 md:pl-0">
                    <Image
                      src={cursiveWord}
                      alt="logo"
                      layout="responsive"
                      width={290}
                      height={150}
                    />
                  </div>
                </div>
              </div>

              <div className="flex items-center mb-2">
                <svg
                  className="w-5 h-5 mr-2 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                  />
                </svg>
                <a
                  href="mailto:diversecreations.co.uk@gmail.com"
                  className="text-gray-600 text-sm"
                >
                  diversecreations.co.uk@gmail.com
                </a>
              </div>
              <div className="flex items-center">
                <svg
                  className="w-5 h-5 mr-2 text-green-500"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a href="tel:+419029312931" className="text-gray-600 text-sm">
                  +447412518018 (WhatsApp)
                </a>
              </div>
            </div>

            {/* Navigation Links (Middle Column) */}

            <div className="w-full flex justify-center md:justify-end lg:justify-center md:col-span-2 md:col-start-2 lg:col-span-1 lg:col-start-auto">
              <nav className="flex flex-col lg:flex-row lg:gap-4 md:gap-2 sm:gap-6">
                <a
                  href="/gallery"
                  className="hover:text-gray-600 font-semibold text-md text-gray-800"
                >
                  Gallery
                </a>
                <a
                  href="/events"
                  className="hover:text-gray-600 font-semibold text-md text-gray-800"
                >
                  Events
                </a>
                <a
                  href="/about"
                  className="hover:text-gray-600 font-semibold text-md text-gray-800"
                >
                  About
                </a>
                <a
                  href="/faqs"
                  className="hover:text-gray-600 font-semibold text-md text-gray-800"
                >
                  FAQs
                </a>

                <a
                  href="/contact"
                  className="hover:text-gray-600 font-semibold text-md text-gray-800"
                >
                  Contact
                </a>
              </nav>
            </div>

            {/* Social Media Icons (Right Column) */}
            <div className="w-full flex justify-center md:justify-end md:col-span-2 lg:col-span-1">
              <div className="flex gap-4">
                <a
                  href="https://www.facebook.com/profile.php?id=61568608107757"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={facebooklogo} alt="fblogo" />
                </a>
                <a
                  href=" https://www.instagram.com/diversecreations.co.uk/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={instalogo} alt="fblogo" />
                </a>
                <a
                  href="https://www.youtube.com/@Diverse.Creations"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image src={youtubelogo} alt="fblogo" />
                </a>
              </div>
            </div>
          </div>

          {/* Separator */}
          <div className="border-t border-gray-200 mb-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <div>

          </div>
          <div className={"lg:pl-48 "}>

          <Link href={"https://ktmbees.com"} target={"_blank"} className={"flex justify-center items-center text-center  "}>
            <p >Crafted By</p>
            <Image src={ktmbeesLogo}  width={120} height={120} alt={"ktmbees"}/>

          </Link>
          </div>
          <a href="/terms-and-conditions" className="hover:text-gray-800 mt-2 md:mt-0">
          Privacy Policy | Terms and Conditions
          </a>
        </div>
      </div>
    </footer>
    </div>
  );
};

export default Footer;
