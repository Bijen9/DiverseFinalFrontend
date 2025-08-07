"use client";

import { ArrowRight, MapPin, Clock } from "lucide-react";
import Image from "next/image";
import { CountdownTimer } from "./CountdownTimer";


export function EventCard({ event }: any) {
  return (
    <>
      <div className="flex items-center justify-center h-[500px]">
        <div className="relative h-[500px] w-[85vw] rounded-2xl overflow-hidden ">
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={event.image}
              alt={event.title}
              className="object-cover"
              fill
              sizes="100vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/30"></div>
          </div>

          {/* Content */}
          <div className="relative h-full font-normal flex flex-col p-8 text-white z-10 justify-between items-start">
            {/* Top content */}
            <div className="space-y-6">
              <div className="flex items-center  space-x-2">
                <div className="flex items-center space-x-2 bg-emerald-500/20 backdrop-blur-sm rounded-full pl-3 pr-4 py-1.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                    <Clock size={12} />
                  </div>
                  <span className="text-sm font-medium">
                    {event.date} • {event.time}
                  </span>
                </div>
              </div>

              <h3 className="text-3xl font-header font-bold leading-tight">
                {event.title}
              </h3>
            </div>

            <div className="flex justify-center">
              <CountdownTimer targetDate={event.eventDate} />
            </div>

            <div className="space-y-6">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <MapPin size={16} className="text-white" />
                </div>
                <span className="text-lg">{event.location}</span>
              </div>

             
              <button className=" sm:gap-5 px-4 py-3 sm:px-6 sm:py-4 rounded-xl bg-green-600 hover:bg-green-700 text-white font-medium transition-colors group self-start">
                
                 <a
                  href={`/events/${event?.slug}`}
                  className="flex items-center gap-3">
                
                <span className="text-base sm:text-lg">Book Now</span>
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </a>
              </button> 
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
