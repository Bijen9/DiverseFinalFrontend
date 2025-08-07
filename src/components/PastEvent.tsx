'use client';

import React, { useState, useRef, useEffect } from 'react';
import { Calendar, MapPin } from 'lucide-react';
import dayjs from 'dayjs';
import { GetRequest } from '../plugins/https';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

interface EventItem {
  id: string;
  title: string;
  location: string;
  date: string;
  start_time: string;
  imageUrl: string;
}

const EventCard: React.FC = () => {
  const router = useRouter();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
const [canScrollNext, setCanScrollNext] = useState(true);
  

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await GetRequest('/events/past/active');
        if (res?.data?.data) {
          const formatted = res.data.data.map((event: any) => ({
            id: event.id,
            slug: event?.slug,
            title: event.event_title || 'Untitled Event',
            location: event.venue_name || 'Unknown Location',
            date: dayjs(event.start_date).isValid()
              ? dayjs(event.start_date).format('dddd MMM D YYYY')
              : 'Invalid Date',
            time: dayjs(event.start_time, 'HH:mm').isValid()
              ? dayjs(event.start_time, 'HH:mm').format('h:mm A') + ' onwards'
              : 'Invalid Time',
            imageUrl: event.image || 'https://via.placeholder.com/700x300?text=No+Image',
          }));
          setEvents(formatted);
        } else {
          setEvents([]);
        }
      } catch (err) {
        console.error('Failed to load events', err);
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  const handlePrev = () => {
    setActiveIndex((prev) => Math.max(prev - 1, 0));
    scrollContainerRef.current?.scrollBy({
      left: -716,
      behavior: 'smooth',
    });
  };

  const handleNext = () => {
    setActiveIndex((prev) => Math.min(prev + 1, events.length - 1));
    scrollContainerRef.current?.scrollBy({
      left: 316,
      behavior: 'smooth',
    });
  };

  const updateScrollButtons = () => {
  const container = scrollContainerRef.current;
  if (!container) return;

  const { scrollLeft, scrollWidth, clientWidth } = container;

  setCanScrollPrev(scrollLeft > 0);
  setCanScrollNext(scrollLeft + clientWidth < scrollWidth - 1); // using `-1` for safe margin
};

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (scrollContainer) {
      scrollContainer.scrollLeft = activeIndex * 716;
    }
  }, [activeIndex]);

  useEffect(() => {
  const container = scrollContainerRef.current;
  if (!container) return;

  container.addEventListener('scroll', updateScrollButtons);
  updateScrollButtons(); // call initially

  return () => {
    container.removeEventListener('scroll', updateScrollButtons);
  };
}, [events]);


  return (
    <div className="w-full max-w-[87vw] mx-auto px-4 sm:px-4 py-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl sm:text-3xl font-normal font-header">Our Past Events</h2>

    <div className="flex gap-2">
      <button
        onClick={handlePrev}
        className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!canScrollPrev}
      >
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={handleNext}
        className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={!canScrollNext}
      >
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>

  {loading ? (
    <div className="flex justify-center py-16">
      <div className="w-6 h-6 border-4 border-green-500 border-t-transparent rounded-full animate-spin" />
    </div>
  ) : events.length === 0 ? (
    <p className="text-center text-gray-400">No past events found.</p>
  ) : (
   <div className="w-full overflow-hidden">
  <div 
    ref={scrollContainerRef}
    className="flex w-full overflow-x-auto snap-x snap-mandatory scrollbar-hide items-center gap-x-4 overflow-y-hidden"
    style={{ scrollPadding: '0 10vw' }}
  >
    {events.map((event:any) => (
      <div 
        key={event.id}
        className="snap-center flex-shrink-0  w-[62vw] md:w-[400px]  h-[420px] rounded-md border border-gray-200 shadow-sm bg-white cursor-pointer hover:shadow-md transition"
        onClick={() => router.push(`/events/past-event/${event?.id}`)}
      >
        {/* Image */}
        <div className="relative h-[240px] w-full overflow-hidden rounded-t-md">
          <Image
            src={event?.imageUrl || "https://via.placeholder.com/700x300?text=Image+Not+Found"}
            alt={event.title}
            fill
            className="object-cover"
            unoptimized
          />
        </div> 

        {/* Content */}
        <div className="p-4 flex flex-col">
          <div className="space-y-2 overflow-hidden">
            <h3 className="text-lg font-bold mb-2 font-body text-black line-clamp-2">
              {event.title}
            </h3>
            <div className="grid mt-3 gap-x-6 gap-y-2 text-sm text-black">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-emerald-600" />
                <span className="line-clamp-1">{event.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={16} className="text-emerald-600" />
                <span className="line-clamp-1">{event.date}</span>
              </div>
            </div>
          </div>
        </div>
      </div> 
    ))}
  </div>
</div>

  )}
</div>

  );
};

export default EventCard;
