"use client";

import { MapPin, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";


interface Event {
  id: string;
  slug: string;
  event_title: string;
  image: string;
  start_date: string;
  end_date?: string;
  start_time: string;
  tickets: { id: number; name: string; price: number }[];
  venue_name: string;
}

interface EventsGridSectionProps {
  events: Event[];
  isCarousel?: boolean;
}

export function EventsGridSection({ events = [], isCarousel }: any) {
  const pathname = usePathname();
  const isEventsPage = pathname === "/events";
  const router = useRouter()
 

  // console.log(events)

    return (
      <section className="py-8 px-4 sm:px-6 md:px-8">
        <div className="max-w-[85vw] mx-auto">
          <div
            className={`${
              isCarousel
                ? "flex overflow-x-auto snap-x snap-mandatory scrollbar-hide gap-4"
                : "grid grid-cols-1 md:grid-cols-3 gap-6"
            }`}
          >
            {events.map((event: any) => (
              
              isEventsPage ? (
                <div
                  key={event.id}
                  className={`rounded-lg overflow-hidden ${
                    isCarousel
                      ? "flex-shrink-0 w-[80vw] sm:w-[400px] max-w-[400px]"
                      : "flex flex-col"
                  }`}
                >
                  <div className="relative h-60 w-full">
                    <Image
                      src={event.image}
                      alt={event.event_title}
                      fill
                      className="object-cover"
                      unoptimized
                    />
                  </div>
                  <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-lg font-bold font-body text-black mb-2">
                      {event.event_title}
                    </h3>
                    <div className="text-sm text-black space-y-1 mb-4">
                      <div className="flex items-center gap-2">
                        <MapPin size={16} className="text-emerald-600" />
                        <span>{event.venue_name}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar size={16} className="text-emerald-600" />
                        <span>
                          {new Date(event.start_date).toLocaleDateString()}
                          {event.end_date &&
                            ` - ${new Date(event.end_date).toLocaleDateString()}`}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock size={16} className="text-emerald-600" />
                        <span>{event.start_time} (onwards)</span>
                      </div>
                    </div>
                    <div className="mt-auto flex justify-between items-center">
    <span className="text-lg font-bold text-gray-800">
      {event.tickets?.length > 0
        ? (() => {
            const prices = event.tickets.map((t:any) => t.price);
            const min = Math.min(...prices);
            const max = Math.max(...prices);
            return max > 0
              ? min === max
                ? `£ ${min}`
                : `£ ${min} to £ ${max}`
              : "Free";
          })()
        : "No tickets available"}
    </span>
    <Link
      href={`/events/${event.slug}`}
      className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
    >
      Book Now
    </Link>
  </div>

                  </div>
                </div>
              ) : (
                

                <div key={event.id}>
                  <div
                    onClick={() => router.push(`/events/${event.slug}`)}
                    className={`cursor-pointer rounded-lg overflow-hidden ${
                      isCarousel
                        ? "flex-shrink-0 w-[80vw] sm:w-[400px] max-w-[400px]"
                        : "flex flex-col"
                    }`}
                  >
                    <div className="relative h-60 w-full">
                      <Image
                        src={event.image}
                        alt={event.event_title}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-lg font-bold font-body text-black mb-2 truncate">
                        {event.event_title}
                      </h3>
                      <div className="text-sm text-black space-y-1 mb-4">
                        <div className="flex items-center gap-2">
                          <MapPin size={16} className="text-emerald-600" />
                          <span className=" truncate">{event.venue_name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Calendar size={16} className="text-emerald-600" />
                          <span>
                            {new Date(event.start_date).toLocaleDateString()}
                            {event.end_date &&
                              ` - ${new Date(event.end_date).toLocaleDateString()}`}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Clock size={16} className="text-emerald-600" />
                          <span>{event.start_time} (onwards)</span>
                        </div>
                      </div>
                      <div className="mt-auto flex justify-between items-center">
                        <span className="text-lg font-bold text-gray-800 text-wrap w-15">
      {event.tickets?.length > 0
        ? (() => {
            const prices = event.tickets.map((t:any) => t.price);
            const min = Math.min(...prices);
            const max = Math.max(...prices);
            console.log("prices:", prices, "min:", min, "max:", max);
            return max > 0
              ? min === max
                ? `£ ${min}`
                : `£ ${min} to £ ${max}`
              : "Free";
          })()
        : "No tickets available"}
    </span>
                        <Link
                          href={`/events/${event.slug}`}
                          className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                          onClick={(e) => e.stopPropagation()}
                        >
                          Book Now
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                

              )
            ))}
          </div>
        </div>
      </section>
    );
}
