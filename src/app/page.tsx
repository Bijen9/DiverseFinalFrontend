"use client"
import React, { useEffect, useState, useRef } from 'react';
import { Hero } from '../components/Hero';
import { EventsSection } from '../components/EventsSection';
import { EventsGridSection } from '../components/EventsGridSection';
import { GallerySection } from '../components/GallerySection';
import VideoGallery from '../components/VideoGallery';
import AnnouncementsPage from '../components/AnnouncementsPage';
import HeroBannerWrapper from '../components/HeroBanner';
import BlogsSectionCard from '../components/BlogsSectionCard';
import BlogCard from '../components/BlogCard';
import Footer from '../components/Footer';
import Link from 'next/link';
import { APIGetEvents, APIGetEvents2  } from '../api/event';
import PastEvent from '../components/PastEvent'
import { GetRequest } from '../plugins/https';


export default function Home() {
  const [isGalleryModalOpen, setIsGalleryModalOpen] = useState(false);  
  const [upcomingEvents, setUpcomingEvents] = useState<any>();
  const [upcomingEventsLimit, setUpcomingEventsLimit] = useState<any>();
  const getEvents = async () => {
    try {
      const response = await GetRequest(`/events?limit=${10}&page=${1}`);

      setUpcomingEvents(response?.data?.data);
    } catch (error) {
      console.error("Failed to fetch event items", error);
    }
  };
  const getEvents2 = async () => {
    try {
      const response = await APIGetEvents2();

      setUpcomingEventsLimit(response?.data?.data);
    } catch (error) {
      console.error("Failed to fetch event items", error);
    }
  };

  useEffect(() => {
    getEvents();
  }, []);
  useEffect(() => {
    getEvents2();
  }, []);
  const eventsRef = useRef<HTMLDivElement>(null);

  const scrollToEvents = () => {
    eventsRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <main className="min-h-screen bg-[#F3F3F3] ">
        <Hero onExploreClick={scrollToEvents} />
        <EventsSection />
        <div ref={eventsRef}>
          <EventsGridSection
            events={upcomingEvents}
            event={upcomingEventsLimit}
          />
        </div>
        {/* view all event hyperlink */}
        <div className="mb-6 flex items-center justify-center px-4">
          <Link
            href="/events"
            className="text-black font-bold text-center underline  hover:text-[#E95E3B] transition"
          >
            View all Events
          </Link>
        </div>
        <AnnouncementsPage />
        <GallerySection onModalToggle={setIsGalleryModalOpen}/>
        <div className={isGalleryModalOpen ? "pointer-events-none opacity-50" : ""}>
        <VideoGallery />
      </div>
        <PastEvent />
        <HeroBannerWrapper />
      </main>
    </>
  );
}
