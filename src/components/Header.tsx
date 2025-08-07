"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { MenuIcon, X } from "lucide-react";
import { cn } from "../lib/utils";
import { usePathname, useRouter } from "next/navigation";
import Logo from "../components/assets/diverselogo.svg";
import Logo2 from "../components/assets/diverselogoblack.svg";
import { deleteCookie, getCookie } from "cookies-next";
import { Avatar, Menu } from "@mantine/core";

import facebooklogo from "../components/assets/fbLogo.svg"
import instalogo from "../components/assets/instaLogo.svg"
import youtubelogo from "../components/assets/youtubelogo.svg"
import SignInModal from "./ui/signInModal";
import { useDisclosure } from "@mantine/hooks";
import { isLoggedIn } from "../components/common/isLoggedIn";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [picture, setPicture] = useState<string | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false); // New state for auth status
  const [modalOpened, { open: openModal, close: closeModal }] = useDisclosure(false);

  const router = useRouter();
  const pathname = usePathname();

  // Check authentication status on client side
  useEffect(() => {
    const cookieValue = getCookie("picture");
    if (cookieValue && typeof cookieValue === "string") {
      setPicture(cookieValue);
    }
    setIsAuthenticated(isLoggedIn());// Set auth status after mount
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine text color based on scroll state and page
  const getTextColor = () => {
    if (isScrolled) return "text-foreground";
    if (isOnLightBackground) return "text-gray-900";
    return "text-white";
  };

  // Determine background color for header
  const getHeaderBackground = () => {
    if (isScrolled) return "bg-background/80 backdrop-blur-md shadow-sm ";
    if (isOnLightBackground) return "bg-white/80 backdrop-blur-md shadow-sm";
    return "bg-transparent";
  };

    const getSidebarNavStyles = (isScrolled: boolean, isOnLightBackground: boolean) => {
    if (isOnLightBackground) {
      return isScrolled
        ? "bg-black/80 backdrop-blur-xl backdrop-saturate-200 will-change-transform"
        : "bg-black/80 backdrop-blur-xl backdrop-saturate-150 will-change-transform";
    }

    return isScrolled
      ? "bg-black/80 backdrop-blur-xl backdrop-saturate-150 will-change-transform"
      : "bg-black/80 backdrop-blur-xl backdrop-saturate-150 will-change-transform";
  };





  // Handle logout
  const handleLogout = () => {
    deleteCookie("token");
    deleteCookie("picture");
    setPicture(null);
    setIsAuthenticated(false); // Update auth status
    setIsMenuOpen(false);
    router.push("/");
  };

  // Check if we're on a page with white/light background
  const isOnLightBackground =
      pathname === "/about" ||
      pathname === "/events" ||
      pathname === "/contact" ||
      pathname === "/gallery" ||
      pathname === "/faqs" ||
      pathname === "/blogs" ||
      pathname.startsWith("/blogs/") ||
      pathname === "/cart" ||
      pathname.startsWith("/cart") ||
      pathname === "/login" ||
      pathname.startsWith("/events");

  return (
      <header
          className={cn(
              "fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-header",
              getHeaderBackground()
          )}
      >
        <div className="w-full px-0 lg:px-6 max-w-[91vw] mx-auto">
          <div className="flex items-center justify-between lg:space-x-0 h-16 mb-1">
            <div className={cn("space-y-9", isMenuOpen ? "lg:block hidden" : "")}>
  {isOnLightBackground || isScrolled ? (
    <Link href="/" className="flex items-center space-x-2 mt-1">
      <Image src={Logo2} alt="Logo" width={175} height={175} />
    </Link>
  ) : (
    <Link href="/" className="flex items-center space-x-2 mt-1">
      <Image src={Logo} alt="Logo" width={175} height={175} />
    </Link>
  )}
</div>
            {/* Desktop Navigation */}
            <nav
  className={cn(
    "hidden lg:flex fixed top-0 right-0 h-screen w-[30rem] z-[9999] flex-col justify-start items-start px-6 py-2 overflow-y-auto transition-all duration-300 ease-in-out transform",
    getSidebarNavStyles(isScrolled, isOnLightBackground),
    isMenuOpen
      ? "translate-x-0 opacity-100 scale-100"
      : "translate-x-full opacity-0 scale-95 pointer-events-none"
  )}
>


              <div className="flex justify-between items-center w-full ">
                <Image src={Logo} alt="Logo" width={160} height={160} />
                <span
                  className=" cursor-pointer p-1 hover:bg-gray-800 hover:rounded-full "
                  onClick={() => setIsMenuOpen(false)}
                >
                  <X color="white" size={24} />
                </span>
              </div>

              <div className="w-full lg:flex flex-col px-6 py-10 space-y-6">
                <Link
                  href="/events"
                  className="text-lg font-body font-bold text-white transition-colors hover:text-green-600 hover:underline"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Events
                </Link>
                <Link
                  href="/gallery"
                  className="text-lg font-body font-bold text-white transition-colors hover:text-green-600 hover:underline"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Gallery
                </Link>
                <Link
                  href="/about"
                  className="text-lg font-body font-bold text-white transition-colors hover:text-green-600 hover:underline"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About Us
                </Link>
                <Link
                  href="/contact"
                  className="text-lg font-body font-bold text-white transition-colors hover:text-green-600 hover:underline"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact Us
                </Link>
              </div>

              
                <div className="w-full flex justify-center items-center">

               <div className="flex gap-3 items-center justify-center pt-14 mt-10">
            <a href="https://www.facebook.com/profile.php?id=61568608107757" target="_blank" rel="noopener noreferrer">
              <Image src={facebooklogo} alt="Facebook" width={30} height={30} />
            </a>
            <a href="https://www.instagram.com/diversecreations.co.uk/" target="_blank" rel="noopener noreferrer">
              <Image src={instalogo} alt="Instagram" width={30} height={30} />
            </a>
            <a href="https://www.youtube.com/@Diverse.Creations" target="_blank" rel="noopener noreferrer">
              <Image src={youtubelogo} alt="YouTube" width={30} height={30} />
            </a>
          </div>
                </div>
            </nav>
            {isMenuOpen && (
  <div
    onClick={() => setIsMenuOpen(false)}
    className="hidden lg:block fixed inset-0 z-[9998] h-screen bg-black/20 "
  />
)}

            {/* Mobile menu button */}
            {/* <button
  onClick={() => setIsMenuOpen(!isMenuOpen)}
  className={cn(
    "p-2 rounded-md transition-colors lg:hidden", // hide on lg+
    isScrolled || isOnLightBackground
      ? "text-foreground hover:bg-muted"
      : "text-white hover:bg-white/10"
  )}
  aria-label="Toggle menu"
>
  {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
</button> */}

{!isMenuOpen && (
  <>
    {/* Mobile hamburger only */}
    <button
      onClick={() => setIsMenuOpen(true)}
      className={cn(
        "p-2 rounded-md transition-colors lg:hidden", // Only on mobile
        isScrolled || isOnLightBackground
          ? "text-foreground hover:bg-muted"
          : "text-white hover:bg-white/10"
      )}
      aria-label="Open mobile menu"
    >
      <MenuIcon size={24} />
    </button>

    {/* Desktop hamburger only */}
    <button
      onClick={() => setIsMenuOpen(true)}
      className={cn(
        "p-2 rounded-md transition-colors hidden lg:inline-flex cursor-pointer", // Only on desktop
        isScrolled || isOnLightBackground
          ? "text-foreground hover:bg-muted"
          : "text-white hover:bg-white/10"
      )}
      aria-label="Open desktop menu"
    >
      <MenuIcon size={24} />
    </button>
  </>
)}



          </div>
        </div>

        {/* Mobile menu */}
       <div 
  className={cn(
    "lg:hidden fixed inset-0 z-[9999] px-3 py-0 flex flex-col lg:justify-between h-screen transition-all duration-[450ms] ease-in-out",
    "bg-black/90 backdrop-blur-2xl backdrop-saturate-200 will-change-transform",
    isMenuOpen
      ? "opacity-100 scale-100 pointer-events-auto"
      : "opacity-0 scale-95 pointer-events-none"
  )}
>
          {/* Top: Logo and Close Button */}
          
          <div className="flex justify-between gap-5 top-0 items-center h-20">
            <Image src={Logo} alt="Logo" width={160} height={160} />
            <button
                onClick={() => setIsMenuOpen(false)}
                className="p-2 rounded-full hover:bg-gray-200 transition"
            >
              <X color="white" size={24} />
            </button>
          </div>

          {/* Middle: Navigation + Sign In/Logout */}
          <div className="flex flex-col items-center space-y-4 top-0 pt-8">
            <Link
                href="/events"
                onClick={() => setIsMenuOpen(false)}
                className="text-lg text-white font-bold font-body hover:text-green-600"
            >
              Events
            </Link>
            <Link
                href="/gallery"
                onClick={() => setIsMenuOpen(false)}
                className="text-lg text-white font-bold font-body hover:text-green-600"
            >
              Gallery
            </Link>
            <Link
                href="/about"
                onClick={() => setIsMenuOpen(false)}
                className="text-lg text-white font-bold font-body hover:text-green-600"
            >
              About Us
            </Link>
            <Link
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="text-lg text-white font-bold font-body hover:text-green-600"
            >
              Contact Us
            </Link>
           
          </div>

          {/* Bottom: Social Media Buttons */}
          <div className="flex gap-3 items-center justify-center pt-14 mt-10">
            <a href="https://www.facebook.com/profile.php?id=61568608107757" target="_blank" rel="noopener noreferrer">
              <Image src={facebooklogo} alt="Facebook" width={30} height={30} />
            </a>
            <a href=" https://www.instagram.com/diversecreations.co.uk/" target="_blank" rel="noopener noreferrer">
              <Image src={instalogo} alt="Instagram" width={30} height={30} />
            </a>
            <a href=" https://www.youtube.com/@Diverse.Creations" target="_blank" rel="noopener noreferrer">
              <Image src={youtubelogo} alt="YouTube" width={30} height={30} />
            </a>
          </div>
        </div>

        <SignInModal opened={modalOpened} onClose={closeModal} />
      </header>
  );
}