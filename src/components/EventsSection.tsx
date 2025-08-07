"use client";

import { useEffect, useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { EventCard } from "./EventCard";
import { GetRequest } from "../plugins/https";

type EventType = {
  id: string;
  event_title: string;
  start_date: string;  // e.g. "2025-07-24"
  start_time: string;  // e.g. "11:11"
  venue_name: string;
  image: string;
};

export function EventsSection() {
  const [events, setEvents] = useState<EventType[]>([]);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: false });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [scrollSnaps, setScrollSnaps] = useState<number[]>([]);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await GetRequest("/events/active?limit=10&page=1");
        setEvents(res?.data?.data || []);
      } catch (err) {
        console.error("Failed to load events", err);
      }
    };

    fetchEvents();
  }, []);

  function useIsMobile(breakpoint = 640) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < breakpoint);

    checkMobile(); // run on mount
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, [breakpoint]);

  return isMobile;
}
const isMobile = useIsMobile();

  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

 useEffect(() => {
  if (!emblaApi || events.length === 0) return;

  const onSelectAndSync = () => {
    setSelectedIndex(emblaApi.selectedScrollSnap());
  };

  emblaApi.reInit(); // Reinitialize after events change
  setScrollSnaps(emblaApi.scrollSnapList()); // ← only works when slides exist
  onSelectAndSync();
  emblaApi.on("select", onSelectAndSync);

  return () => {
    emblaApi.off("select", onSelectAndSync);
  };
}, [emblaApi, events]); // ← add `events` here

  return (
    <section id="events" className="mt-8">
      <div className="mb-10  px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-header mb-1">Upcoming events with Diverse Creations</h2>
          <p className="text-black text-lg">
            Discover our range of outdoor experiences, from beginner-friendly day hikes to challenging multi-day expeditions.
          </p>
        </div>
      </div>

      <div className="relative">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {events.map((event:any) => (
              <div key={event.id} className="flex-[0_0_100%] min-w-0 px-6">
                <EventCard
                  event={{
                    slug: event?.slug,
                    title: event.event_title,
                    date: event.start_date,
                    time: event.start_time,
                    location: event.venue_name,
                    image: event.image,
                    eventDate: new Date(`${event.start_date}T${event.start_time || "00:00:00"}`),
                  }}
                />
              </div>
            ))}
          </div>
        </div>

      {!isMobile && selectedIndex > 0 && (
  <button
    onClick={() => emblaApi?.scrollPrev()}
    className="absolute top-1/2 left-4 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full shadow-md text-gray-800 hover:bg-white transition-colors z-10"
    aria-label="Previous slide"
  >
    <ChevronLeft size={20} />
  </button>
)}

{!isMobile && selectedIndex < scrollSnaps.length - 1 && (
  <button
    onClick={() => emblaApi?.scrollNext()}
    className="absolute top-1/2 right-4 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-full shadow-md text-gray-800 hover:bg-white transition-colors z-10"
    aria-label="Next slide"
  >
    <ChevronRight size={20} />
  </button>
)}

      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {scrollSnaps.map((_, index) => (
          <button
            key={index}
            onClick={() => scrollTo(index)}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              index === selectedIndex ? "bg-emerald-500 w-8" : "bg-gray-300 hover:bg-gray-400"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
