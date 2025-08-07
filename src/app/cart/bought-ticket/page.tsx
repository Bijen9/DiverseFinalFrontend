'use client'
import Image from "next/image";
import React, { useState } from "react";
import img from "../../../components/assets/ticketimg.jpg";
import barcode from "../../../components/assets/barcode.png";
import diverselogo from "../../../components/assets/diverselogo.svg";
import { Pagination } from "@mantine/core";

const BoughtTicket = () => {
  const [page, setPage] = useState(1);
  const limit = 3;
  const [totalPages, setTotalPages] = useState(1);
    const TicketDesign = () => {
        const ticketDetails = [
                {
                name: "General Admission",
                ticketnumber: "23T5645H",
                bookedby: "Rajesh Hamal",
                eventtitle: "Pahelo Batti Muni",
                location: "Tudikhel",
                eventdate: "2-5-2025"
            },
                {
                name: "General Admission",
                ticketnumber: "23T5645H",
                bookedby: "Rajesh Hamal",
                eventtitle: "Pahelo Batti Muni",
                location: "Tudikhel",
                eventdate: "2-5-2025"
            },
                {
                name: "General Admission",
                ticketnumber: "23T5645H",
                bookedby: "Rajesh Hamal",
                eventtitle: "Pahelo Batti Muni",
                location: "Tudikhel",
                eventdate: "2-5-2025"
            },
        ]
        
        return (
           <>
           { ticketDetails.map((ticket:any, index) => (

               <div key={index} className="w-full sm:w-auto  lg:px-0 pb-5 ">
              <div
                className="border border-black rounded-lg shadow-md shadow-gray-400
                       w-[66vw] h-auto md:w-[40vw] lg:w-[17vw] lg:h-[23vw]  flex-shrink-0 transition-transform duration-500"
              >
                <div className="relative w-full h-[60vw] sm:h-[45vw] md:h-[30vw] lg:h-[15vw] rounded-t-lg">
                  <div className="absolute top-1 right-2 z-10">
                    <Image src={diverselogo} alt="diverlogo" />
                  </div>
                  <div className="absolute top-[50%] -right-[7%] z-10 text-white font-bold rotate-90 text-nowrap text-sm">
                    General Admission
                  </div>
                  <Image
                    src={img}
                    alt="ticketImage"
                    className="h-full w-full object-cover rounded-t-lg"
                  />
                </div>
  
                <div className="flex justify-center space-x-2 -mt-2 z-10 relative">
                  {[...Array(9)].map((_, i) => (
                    <span
                      key={i}
                      className="w-4 h-4 rounded-full border border-black bg-white"
                    />
                  ))}
                </div>
  
                <div className="p-2 grid grid-cols-3 lg:grid-cols-5 items-start gap-2 lg:gap-4 ">
                  {/* Ticket Info - spans more columns on desktop */}
                  <div className="space-y-1 text-[10px] col-span-2 lg:col-span-4">
                    <div>
                      <span className="font-bold">Ticket Number:</span>{" "}
                      <span className="text-green-600 font-bold">{ticket.ticketnumber}</span>
                    </div>
                    <div>
                      <span className="font-bold">Booked by:</span>{" "}
                      <span className="text-green-600 font-bold">
                        {ticket.bookedby}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold">Event Title:</span>{" "}
                      <span className="text-green-600 font-bold">
                        {ticket.eventtitle} 
                      </span>
                    </div>
                    <div>
                      <span className="font-bold">Location:</span>{" "}
                      <span className="text-green-600 font-bold">
                        {ticket.location}
                      </span>
                    </div>
                    <div>
                      <span className="font-bold">Event Date:</span>{" "}
                      <span className="text-green-600 font-bold">{ticket.eventdate}</span>
                    </div>
                  </div>
  
                  {/* Barcode - stays on the right on desktop */}
                  <div
                    className="
       w-[60px] h-[60px]
      sm:w-[70px] sm:h-[70px]
      md:w-[80px] md:h-[80px]
      lg:w-[90px] lg:h-[90px]
      lg:col-span-1 lg:justify-self-end"
                  >
                    <Image
                      src={barcode}
                      alt="barcodeimg"
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
           ))
        }
           </>
        )
    }
  return (
    <>
      <main className="mt-28">
        <div className="w-auto max-w-[170vh] h-auto flex flex-col justify-center rounded-lg mx-auto text-black px-4 md:px-5 bg-white overflow-hidden pb-16 pt-10 sm:pt-0 sm:pb-0">
          {/* Recently bought ticket */}
          <div className="flex flex-col items-center md:items-start ">

          <h1 className="font-body font-bold mt-2 mb-2">
            Recently Bought Tickets
          </h1>
          <div className="grid grid-cols-1 md:gap-x-3 md:grid-cols-2 lg:grid-cols-4 justify-items-center md:justify-items-start">

          <TicketDesign/> 
          </div>
          </div>
           <div className="flex justify-center mt-6 mb-6">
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

          {/* Past Tickets */}
          {/* <div className="flex flex-col items-center md:items-start ">

          <h1 className="font-body font-bold mt-2 mb-2">
            Your Tickets History
          </h1>
          <div className="grid grid-cols-1 md:gap-x-3 md:grid-cols-2 lg:grid-cols-4 justify-items-center md:justify-items-start">

          <TicketDesign/>
          </div>
          </div> */}
        </div>
      </main>
    </>
  );
};

export default BoughtTicket;
