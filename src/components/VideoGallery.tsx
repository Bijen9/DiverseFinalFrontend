"use client";

import { GetRequest } from "../plugins/https";
import React, { useState, useRef, useEffect } from "react";

interface VideoCardProps {
  thumbnailUrl: string;
  videoUrl: string;
  isActive: boolean;
  onClick: () => void;
}

function convertToEmbedUrl(url: string): string {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
  const match = url.match(regex);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

const VideoCard: React.FC<VideoCardProps> = ({
  thumbnailUrl,
  videoUrl,
  isActive,
  onClick,
}) => {
  return (
    <div
className="relative flex-shrink-0 w-[82vw] sm:w-[70vw] md:w-[50vw] h-[45vw] max-h-[400px]  rounded-xl overflow-hidden shadow hover:shadow-lg transition-transform  hover:scale-101 cursor-pointer"

  onClick={onClick}
>
      <img
        src={thumbnailUrl}
        alt="Video thumbnail"
        className="w-full h-full object-cover"
      />
      {/* Show play icon on all videos */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="bg-white bg-opacity-80 rounded-full p-2.5 flex items-center justify-center">
          <svg
            className="w-6 h-6 text-red-600"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M10 6v12l8-6z" />
          </svg>
        </div>
      </div>
    </div>
  );
};

const VideoModal: React.FC<{ videoUrl: string; onClose: () => void }> = ({
  videoUrl,
  onClose,
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
    useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 bg-black/80 bg-opacity-50 flex items-center justify-center z-50">
      <div ref={modalRef} className="bg-white rounded-lg p-4 w-full max-w-2xl">
        <div className="flex justify-end">
          <button onClick={onClose} className="text-gray-600 hover:text-gray-800">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div  className="relative w-full h-[80vw] md:h-[60vw] lg:h-[30vw]" >
          <iframe
            className="absolute inset-0 w-full h-full"
            src={`${convertToEmbedUrl(videoUrl)}?wmode=transparent`}

            title="Video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{ zIndex: 0, position: "relative" }}
          />
        </div>
      </div>
    </div>
  );
};

const VideoGallery: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [videos, setVideos] = useState<any>();
  const filteredVideos = videos?.filter((video: any) => video?.itemType === "VIDEO") || [];

  const scrollContainerRef = useRef<HTMLDivElement>(null);


const getVideos = async()=>{
  try {
    const res = await GetRequest("gallery/videos")
   
    setVideos(res?.data?.data)
  } catch (error) {
    
  }
}
useEffect(()=>{
getVideos()
},[])





  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
    const scrollAmount = window.innerWidth * 0.8 + 16;
    scrollContainerRef.current?.scrollBy({
      left: -scrollAmount,
      behavior: "smooth",
    });
  };

  const handleNext = () => {
   setActiveIndex((prev) => Math.min(prev + 1, filteredVideos.length - 1));

    const scrollAmount = window.innerWidth * 0.8 + 16; // 80vw + margin
    scrollContainerRef.current?.scrollBy({
      left: scrollAmount,
      behavior: "smooth",
    });
  };

  const handleVideoClick = (videoUrl: string, index: number) => {
    setActiveIndex(index);
    setSelectedVideo(videoUrl);
  };

  const handleCloseModal = () => {
    setSelectedVideo(null);
  };

  return (
    <div className="flex flex-col items-center py-8">
      <div className="w-full max-w-[87vw] flex justify-between items-center mb-6 px-4">
        <h2 className="text-2xl sm:text-3xl font-normal font-header">Videos</h2>
        <div className="flex gap-2">
          <button
  onClick={handlePrev}
  disabled={activeIndex === 0}
  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
    activeIndex === 0
      ? "bg-green-300 cursor-not-allowed"
      : "bg-green-500 hover:bg-green-600"
  }`}
>
  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
  </svg>
</button>

<button
  onClick={handleNext}
  disabled={activeIndex === filteredVideos.length - 1}
  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors duration-200 ${
    activeIndex === filteredVideos.length - 1
      ? "bg-green-300 cursor-not-allowed"
      : "bg-green-500 hover:bg-green-600"
  }`}
>
  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
  </svg>
</button>


        </div>
      </div>
      <div className="w-full max-w-[83vw] lg:max-w-[85vw] flex justify-center">
        <div className="w-full max-w-[87vw] overflow-hidden"> 
          <div
            ref={scrollContainerRef}
            className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide items-center gap-4"
            style={{ scrollPadding: "0 10vw" }}
            
          >
           {filteredVideos.map((video: any, index: any) => (

              <VideoCard
                key={video.id}
                thumbnailUrl={video?.thumbnailUrl}
                videoUrl={video?.assetUrl}
                isActive={index === activeIndex}
                onClick={() => handleVideoClick(video.assetUrl, index)}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedVideo && (
        <VideoModal videoUrl={selectedVideo} onClose={handleCloseModal} />
      )}
    </div>
  );
};

export default VideoGallery;
