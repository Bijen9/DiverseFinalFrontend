"use client";

import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import Image from "next/image";

interface GalleryModalProps {
  selectedImage: string;
  isVideo: boolean;
  videoId: string | null;
  onClose: () => void;
}

export default function GalleryModal({
  selectedImage,
  isVideo,
  videoId,
  onClose
}: GalleryModalProps) {
  useEffect(() => {
    document.body.classList.add("overflow-hidden");
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, []);

  if (typeof document === "undefined") return null;

  return ReactDOM.createPortal(
    <div
      className="fixed inset-0 z-[9999] bg-black/80 flex justify-center items-center px-4 p-4 pt-24 pb-24"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl aspect-video rounded-lg overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {isVideo ? (
          <iframe
            className="w-full h-full rounded-lg"
            src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&modestbranding=1&rel=0`}
            title="YouTube video player"
            frameBorder="0"
            allow="autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <Image
            src={selectedImage}
            alt="Full View"
            fill
            className="rounded-lg object-cover"
            sizes="(max-width: 1024px) 100vw, 400px"
          />
        )}

        <button
          className="absolute top-2 right-2 text-white text-xl bg-black bg-opacity-50 rounded-full px-3 py-1 z-10"
          onClick={onClose}
        >
          ✕
        </button>
      </div>
    </div>,
    document.body
  );
}
