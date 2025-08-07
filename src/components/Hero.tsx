"use client";
import { useEffect, useRef, useState } from "react";
import { GoogleLogin } from "./GoogleLogin";
import { getCookie } from "cookies-next";
import Image from "next/image";
// import fallback from "/hero-fallback.jpg";
import { CornerDownLeft } from "lucide-react";
import Link from "next/link";
import { cn } from "../lib/utils";
import { Avatar, Menu } from "@mantine/core";

interface HeroProps {
  onExploreClick: () => void;
}

export function Hero({ onExploreClick }: HeroProps) {
  const [videoFailed, setVideoFailed] = useState(false);
  const [hasToken, setHasToken] = useState(false);
  const hasLoadedVideo = useRef(false);
  let blurAmount = 4;

  let videosrc = "/videos/heropage-video.mp4";

  useEffect(() => {
    const token = getCookie("token");
    setHasToken(!!token);
  }, []);

  useEffect(() => {
    const timeout = setTimeout(() => {
      // If video hasn’t loaded in 3s, assume failure
      if (!hasLoadedVideo.current) {
        setVideoFailed(true);
      }
    }, 25000);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-visible">
      {/* Background media */}
      {!videoFailed ? (
        <video
          
          playsInline
          style={{ filter: `blur(${blurAmount}px)` }}
          width="100"
          height="100%"
          className="absolute inset-0 w-full h-full object-cover z-0"
          muted
          preload="auto"
          autoPlay
          loop
          onError={() => setVideoFailed(true)}
          onCanPlayThrough={() => {
    hasLoadedVideo.current = true;
    setVideoFailed(false);
  }}
        >
          <source src={videosrc} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={"/hero-fallback.jpg"}
          alt="Hero Fallback"
          fill
          className="object-cover z-0"
        />
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        <h1 className="text-4xl md:text-4xl lg:text-5xl font-semi-bold text-white mb-4 tracking-tight font-header">
          Welcome to Diverse Creations
        </h1>
        <p className="text-lg md:text-2xl text-white/90 mb-8 leading-relaxed font-body">
          Join our community of adventure seekers for unforgettable outdoor
          experiences.
        </p>

        <div
          onClick={onExploreClick}
          className="cursor-pointer inline-flex gap-2 items-center justify-center px-8 py-3 text-base font-medium rounded-md text-white bg-green-600 hover:bg-green-700 transition-colors shadow-lg hover:shadow-emerald-500/30"
        >
          Explore Events
          <CornerDownLeft size={20} />
        </div>
      </div>
     
    </section>
  );
}
