"use client";

import React, { useState, useRef, useEffect } from "react";
import { EventsGridSection } from "../../components/EventsGridSection";
import { useRouter, useParams } from "next/navigation";
import { APIGetEvents } from "../../api/event";
import { Pagination, Select, TextInput } from "@mantine/core";
import { GetRequest } from "../../plugins/https";
import Image from "next/image";
import search from "../../components/assets/search.svg";
import showNotify from "../../utils/notify";
import dayjs from 'dayjs';
import { APIGetAllActiveEventCategory } from "../../api/category";

interface PastEvent {
  id: string;
  title: string;
  imageUrl: string;
  location: string;
  date: string;
  time: string;
  price: string;
}

interface UpcomingEvent {
  id: string;
  title: string;
  image: string;
  status: string[];
  dateRange: string;
  duration: string;
  time: string;
  tickets: { id: number; name: string; price: number }[];
  location: { name: string; address: string; fullAddress: string };
}

const EventCard: React.FC<{ event: PastEvent }> = ({
  event,
}: {
  event: PastEvent;
}) => {
  const router = useRouter()
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex-shrink-0  w-[62vw] md:w-[400px]"
    onClick={() => router.push(`/events/past-event/${event?.id}`)}
    >
      <img
        src={event.imageUrl}
        alt={event.title}
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <h3 className="text-lg font-bold font-body text-black mb-2">
          {event.title}
        </h3>
        <div className="flex items-center gap-2 text-gray-600 text-sm mt-2">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
            />
          </svg>
          <span>{event.location}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 text-sm mt-1">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7H3v12a2 2 0 002 2z"
            />
          </svg>
          <span>{event.date}</span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 text-sm mt-1">
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <span>{event.time}</span>
        </div>
      </div>
    </div>
  );
};

const EventsPage: React.FC = () => {
  const [upcomingEvents, setUpcomingEvents] = useState<any>();
  const [totalItem, setTotalItem] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");
  const [pastEvents, setPastEvents] = useState<PastEvent[]>([]);
  // const [loading, setLoading] = useState<boolean>(true);
  const [activeIndex, setActiveIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);
    const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(true);
  const [searchLocation, setSearchLocation] = useState("");
  const [searchCategory, setSearchCategory] = useState("ALL");
  const [eventCategories, setEventCategories] = useState([
    {
      label: "All",
      value: "ALL",
    },
  ]);
  const [page, setPage] = useState(1);
  const limit = 10;
  const [totalPages, setTotalPages] = useState(1);

  const router = useRouter();
  const getAllActiveEventCategories = async () => {
    try {
      const response = await APIGetAllActiveEventCategory();
      const fetchedCategories = response?.data?.map((item: any) => ({
        label: item?.name,
        value: item?.id,
      }));


      setEventCategories([
        { label: "All", value: "ALL" },
        ...fetchedCategories,
      ]);
    } catch (e: any) {
      showNotify("error", e);
    }
  };

  useEffect(() => {
    getAllActiveEventCategories();
  }, []);

  const getEvents = async () => {
    try {
      const response = await GetRequest(
        `/events/active?limit=${limit}&page=${page}&searchTerm=${searchTerm}&location=${searchLocation}&category=${searchCategory}`
      );

      setUpcomingEvents(response?.data?.data);
      setTotalItem(response?.data?.total);
      setTotalPages(response?.data.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch event items", error);
    }
  };

  useEffect(() => {
    getEvents();
  }, [page, searchTerm, searchLocation, searchCategory]);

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
            setPastEvents(formatted);
          } else {
            setPastEvents([]);
          }
        } catch (err) {
          console.error('Failed to load events', err);
          setPastEvents([]);
        }
        //  finally {
        //   setLoading(false);
        // }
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
        setActiveIndex((prev) => Math.min(prev + 1, pastEvents.length - 1));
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
    }, [pastEvents]);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      {/* Main Content */}
      <main className="w-full mx-auto px-4 sm:px-6 md:px-8 py-8">
        {/* Upcoming Events Section */}
        <section className="mb-12 ">
          <div className="mt-12 space-y-4 max-w-[85vw] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h1 className="md:text-3xl text-2xl font-body font-bold">
                Events
              </h1>

              <div className="grid grid-cols-1 gap-y-2 md:grid-cols-3 md:gap-x-4 w-full md:w-auto">
                <span className="px-4 py-1 border border-gray-300 rounded-3xl cursor-pointer">
                  <Select
                    data={eventCategories}
                    value={searchCategory || null}
                    defaultValue="ALL"
                    allowDeselect={false}
                    searchable
                    onChange={(_value, option: any) =>
                      setSearchCategory(option?.value)
                    }
                    styles={{
                      input: {
                        border: "none",
                        borderRadius: "1.5rem",
                        padding: "0.5rem 1rem",
                        backgroundColor: "transparent",
                        fontSize: "0.875rem",
                      },
                      dropdown: {
                        borderRadius: "0.5rem",
                      },
                    }}
                  />
                </span>
                <span className="px-4 py-1 border border-gray-300 rounded-3xl cursor-pointer">
                  <TextInput
                    type="text"
                    placeholder="Search Venue..."
                    className="outline-none flex-1 bg-transparent"
                    onChange={(e) => setSearchLocation(e.target.value)}
                    styles={{
                      input: {
                        border: "none",
                        borderRadius: "1.5rem",
                        padding: "0.5rem 1rem",
                        backgroundColor: "transparent",
                        fontSize: "0.875rem",
                      },
                    }}
                  />
                </span>
                <div className="flex items-center border border-gray-300 rounded-3xl px-4 py-1 w-full md:w-auto">
                  <Image
                    src={search}
                    alt="search icon"
                    width={18}
                    height={18}
                    className="mr-2"
                  />
                  <TextInput
                    type="text"
                    placeholder="Search..."
                    className="outline-none flex-1 bg-transparent"
                    onChange={(e) => setSearchTerm(e.target.value)}
                    styles={{
                      input: {
                        border: "none",
                        borderRadius: "1.5rem",
                        padding: "0.5rem 1rem",
                        backgroundColor: "transparent",
                        fontSize: "0.875rem",
                      },
                    }}
                  />
                </div>
              </div>
            </div>

            <p className="text-gray-600 text-sm">
              {totalItem} upcoming events found
            </p>
          </div>

          <EventsGridSection events={upcomingEvents} />
          {/* <div className="flex justify-center mt-6"></div> */}
        </section>
        <div className="flex justify-center mt-3 mb-10">
          <Pagination
            total={totalPages}
            value={page}
            onChange={setPage}
            size="sm"
            styles={{
              control: {
                fontWeight: 600,
              },
            }}
          />
        </div>

        {/* Past Events Section (Carousel) */}
         <section >
            <div className="flex justify-between items-center mb-4 max-w-[85vw] mx-auto ">
              <h2 className="text-2xl sm:text-3xl font-bold font-body text-gray-800">Our Past Events</h2>
              <div className="flex gap-2">
                <button
                    onClick={handlePrev}
                    className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center disabled:opacity-50"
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
                    className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center disabled:opacity-50"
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
            <div
                ref={scrollContainerRef}
                className="flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4 max-w-[85vw] mx-auto "
            >
              {pastEvents?.map((event) => (
                  <EventCard key={event.id} event={event} />
              ))}
            </div>
          </section> 

        
      </main>
    </div>
  );
};

export default EventsPage;
