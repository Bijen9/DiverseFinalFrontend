"use client";

import { useEffect, useState, useRef } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, Share2, ChevronLeft } from "lucide-react";
import { APIGetSingleEvent } from "../../../../api/event";
import { GetRequest } from "../../../../plugins/https";

function convertToEmbedUrl(url: string) {
  const regex = /(?:youtube\.com\/watch\?v=|youtu\.be\/)([^&]+)/;
  const match = url.match(regex);
  return match ? `https://www.youtube.com/embed/${match[1]}` : url;
}

export default function ExactEventBookingPage() {
  const params = useParams();
  const { id } = params;

  const [event, setEvent] = useState<any>(null);
  const [activeTab, setActiveTab] = useState("overview");
  const [videos, setVideos] = useState<any[]>([]);
  const [images, setImages] = useState<any[]>([]);
  const [showAllImages, setShowAllImages] = useState(false);

  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const videoScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const eventRes = await GetRequest(`events/one/${id}`);
        setEvent(eventRes?.data);

        const videoRes = await GetRequest(
          `gallery/past-event-videos/${id}?limit=5&page=1`
        );
        setVideos(videoRes?.data?.data || []);

        const imageRes = await GetRequest(
          `gallery/past-event-image/${id}?limit=50&page=1`
        );
        setImages(imageRes?.data?.data || []);
      } catch (err) {
        console.error("Error fetching data", err);
      }
    };

    fetchData();
  }, [id]);

  const handleShare = () => {
    if (!event) return;
    if (navigator.share) {
      navigator.share({
        title: event.event_title,
        text: `Check out this amazing event: ${event.event_title}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Event link copied to clipboard!");
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return <div dangerouslySetInnerHTML={{ __html: event?.overview }} />;
      case "expect":
        return (
          <div dangerouslySetInnerHTML={{ __html: event?.what_to_expect }} />
        );
      case "included":
        return (
          <div dangerouslySetInnerHTML={{ __html: event?.whats_included }} />
        );
      case "bring":
        return (
          <div dangerouslySetInnerHTML={{ __html: event?.what_to_bring }} />
        );
      default:
        return null;
    }
  };

  if (!event) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-[5rem] text-gray-600">
        Loading event details...
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-[5rem] bg-gray-100">
      <section>
        {/* Breadcrumb */}
        <div className="bg-gray-100 border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-4">
            <div className="flex items-center text-xs sm:text-sm text-gray-600">
              <Link
                href="/events"
                className="flex items-center hover:text-gray-800 transition-colors"
              >
                <ChevronLeft size={16} className="mr-1" /> Events
              </Link>
              <span className="mx-2">/</span>
              <span className="text-gray-800 truncate">
                Event: {event?.event_title}
              </span>
            </div>
          </div>
        </div>

        {/* Banner */}
        <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[500px]">
          <Image
            src={event?.image}
            alt={event?.event_title || "Event Image"}
            fill
            className="object-cover"
            quality={100}
          />
        </div>

        {/* Event Info */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 lg:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left */}
            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white rounded-lg p-6">
                <div className="flex items-start justify-between mb-6">
                  <h1 className="text-3xl font-bold font-body text-gray-900 pr-4">
                    {event?.event_title}
                  </h1>
                  <button 
                    onClick={handleShare}
                    className="text-gray-400 hover:text-gray-600 p-1"
                  >
                    <Share2 size={20} />
                  </button>
                </div>

                <div className="mb-4 sm:mb-8">
                  <h2 className="text-base sm:text-lg font-bold font-body text-gray-900 mb-3 sm:mb-4">
                    Date 
                  </h2>
                  <div className="space-y-3">
                    <div className="flex items-start">
                      <Calendar
                        size={16}
                        className="mr-3 text-gray-500 mt-0.5"
                      />
                      <span className="text-base text-gray-700">
                        {new Date(event?.start_date).toLocaleDateString()}
                        {event?.end_date &&
                          ` - ${new Date(
                            event?.end_date
                          ).toLocaleDateString()}`}
                      </span>
                    </div>
                    
                  </div>
                </div>

                <div className="text-base">{renderTabContent()}</div>
              </div>
            </div>

            {/* Right */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white rounded-lg p-4 sm:p-6 w-full">
                <h2 className="text-base sm:text-lg font-bold font-body text-gray-900 mb-3 sm:mb-6">
                  Location
                </h2>
                <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-6">
                  <div className="flex items-start">
                    <MapPin
                      size={16}
                      className="text-gray-500 mr-3 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <span className="text-sm sm:text-base text-gray-700">
                        {event?.venue_name}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="w-full h-40 sm:h-48 bg-gray-200 rounded-lg overflow-hidden">
                  <div
                    className={"px-10 pb-4 iframeContainerContact"}
                    dangerouslySetInnerHTML={{
                      __html: event?.map_url,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 ">
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-bold font-body text-gray-900 mb-4">
              About Event
            </h2>
            <div
              className="prose max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: event?.pastEvent_description }}
            />
          </div>
        </section>
        {/* Images Grid */}
        {images.length > 0 && (
          <div className="w-full mx-auto px-4 sm:px-6 pt-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold font-body text-gray-900">
                Images of {event?.event_title}
              </h2>
              <button
                className="text-sm font-medium text-blue-600 hover:underline"
                onClick={() => setShowAllImages(!showAllImages)}
              >
                {showAllImages ? "View less" : "View all"}
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {(showAllImages ? images : images.slice(0, 6)).map(
                (image, index) => (
                  <div
                    key={image.id}
                    className="relative w-full h-64 rounded overflow-hidden shadow hover:shadow-lg transition-transform transform hover:scale-105 cursor-pointer"
                    onClick={() => setSelectedImage(image.assetUrl)}
                  >
                    <Image
                      src={image.assetUrl || "/placeholder.jpg"}
                      alt={`Image ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                )
              )}
            </div>
          </div>
        )}

        {/* Videos */}
        {videos.length > 0 && (
          <div className="w-full mx-auto px-4 sm:px-6 pt-10">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold font-body text-gray-900">
                Videos of {event?.event_title}
              </h2>
              <div className="space-x-2">
                <button
                  onClick={() => {
                    setActiveVideoIndex(Math.max(activeVideoIndex - 1, 0));
                    videoScrollRef.current?.scrollBy({
                      left: -videoScrollRef.current.offsetWidth,
                      behavior: "smooth",
                    });
                  }}
                  className="w-8 h-8 bg-green-500 rounded-full text-white flex items-center justify-center -ml-8 -mb-8"
                  disabled={activeVideoIndex === 0}
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() => {
                    setActiveVideoIndex(
                      Math.min(activeVideoIndex + 1, videos.length - 1)
                    );
                    videoScrollRef.current?.scrollBy({
                      left: videoScrollRef.current.offsetWidth,
                      behavior: "smooth",
                    });
                  }}
                  className="w-8 h-8 bg-green-500 rounded-full text-white flex items-center justify-center"
                >
                  <ChevronLeft size={16} className="rotate-180" />
                </button>
              </div>
            </div>
            <div className="w-full overflow-hidden">
              <div ref={videoScrollRef} className="flex overflow-x-auto gap-6">
                {/* {videos.map((video, index) => (
                  <div
                    key={video.id}
                    onClick={() => setSelectedVideo(video.assetUrl)}
                    className="relative flex-shrink-0 w-full md:w-6/12 h-[400px] rounded-xl overflow-hidden shadow-md cursor-pointer object-contain"
                  >
                    <img
                      src={video.thumbnailUrl || "/placeholder.jpg"}
                      alt={`Video ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))} */}
                {videos.map((video, index) => (
                  <div
                    key={video.id}
                    onClick={() => setSelectedVideo(video.assetUrl)}
                    className="relative flex-shrink-0 w-full md:w-6/12 h-[400px] rounded-xl overflow-hidden shadow hover:shadow-lg transition-transform transform hover:scale-105 cursor-pointer"
                  >
                    {/* Thumbnail */}
                    <img
                      src={video.thumbnailUrl || "/placeholder.jpg"}
                      alt={`Video ${index + 1}`}
                      className="w-full h-full object-cover"
                    />

                    {/* Play icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="bg-white/80 rounded-full p-3">
                        <svg
                          className="w-8 h-8 text-red-600"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M10 6v12l8-6z" />
                        </svg>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Video Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white rounded-lg p-4 w-full max-w-3xl">
              <div className="flex justify-end">
                <button
                  onClick={() => setSelectedVideo(null)}
                  className="text-gray-600 hover:text-gray-800"
                >
                  <span className="text-lg">×</span>
                </button>
              </div>
              <div className="relative w-full" style={{ paddingTop: "56.25%" }}>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={convertToEmbedUrl(selectedVideo)}
                  title="Video player"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        )}

        {/* Image Modal */}
        {selectedImage && (
          <div
            className="fixed inset-0 z-50 bg-black bg-opacity-70 flex items-center justify-center"
            onClick={() => setSelectedImage(null)}
          >
            <div
              className="relative max-w-4xl w-full px-4"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={selectedImage}
                alt="Selected"
                width={1200}
                height={800}
                className="rounded-lg w-full h-auto object-contain"
              />
              <button
                className="absolute top-2 right-2 text-white bg-black bg-opacity-60 rounded-full px-3 py-1 text-xl"
                onClick={() => setSelectedImage(null)}
              >
                ×
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
