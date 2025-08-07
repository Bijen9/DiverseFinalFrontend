import Image from "next/image";
import React from "react";
import img from "../../../components/assets/ticketimg.jpg";
import barcode from "../../../components/assets/barcode.png";
import diverselogo from "../../../components/assets/diverselogo.svg";

const SuccessTicket = () => {
  return (
    <>
      <main className="mt-28">
       <div className="w-auto max-w-6xl h-auto rounded-lg mx-auto text-black px-4 md:px-10 bg-white overflow-hidden pb-16 pt-10 sm:pt-0 sm:pb-0">

<div className="grid max-w-5xl  space-y-10 lg:space-y-0 h-auto items-center justify-center gap-6 md:py-[10vw] lg:py-12 grid-cols-1 lg:grid-cols-2 ">

            {/* Left side content */}
            <div className="flex flex-col items-center lg:items-start flex-1 ">
                <div className="text-black text-md 
                max-w-[90vw] sm:max-w-[70vw] md:max-w-[62vw] 
                lg:max-w-[23vw] lg:text-lg 
                text-center lg:text-left leading-[2.3]">
   <p className="leading-[2]">
    Congratulations! You reserved yourself a General Admission ticket for our Event
  </p>
  <h1 className="font-bold font-body ">(Event Name)</h1>
</div>
              <div className="flex space-x-3 mt-7 mb-2">
                <button className="bg-green-600 rounded-lg text-xs md:text-md px-4 py-2 text-white hover:bg-green-700 transition duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                  Download my Ticket
                </button>
                <button className="rounded-lg text-xs md:text-md px-4 py-2 border border-green-600 text-green-600 hover:bg-green-600 hover:text-white transition duration-200 shadow-sm hover:shadow-md transform hover:scale-105">
                  Email me
                </button>
              </div>
            </div>

            {/* Image part */}
            <div className="w-full sm:w-auto px-4 sm:px-8 lg:px-0 flex justify-center">
  <div
    className="
      border border-black rounded-lg shadow-md shadow-gray-400
      w-full max-w-[65vw] sm:max-w-[60vw] md:max-w-[35vw] lg:max-w-[29vw] xl:max-w-[17vw]
      h-[98vw] sm:h-[46vw] md:h-[48vw] lg:h-[43vw] xl:h-[25vw]
      flex-shrink-0 -rotate-[20deg] transition-transform duration-500
    "
  >
    {/* Ticket Top Image */}
    <div className="relative w-full h-[60vw] sm:h-[45vw] md:h-[30vw] xl:h-[15vw] rounded-t-lg">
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

    {/* Dots */}
    <div className="flex justify-center space-x-2 -mt-2 z-10 relative">
      {[...Array(9)].map((_, i) => (
        <span
          key={i}
          className="w-4 h-4 rounded-full border border-black bg-white"
        />
      ))}
    </div>

    {/* Info + Barcode */}
    <div className="p-2 grid grid-cols-3 xl:grid-cols-5 items-start gap-2 xl:gap-4">
      <div className="space-y-1 text-[10px] col-span-2 xl:col-span-4">
        <div>
          <span className="font-bold">Ticket Number:</span>{" "}
          <span className="text-green-600 font-bold">12L123DLJ</span>
        </div>
        <div>
          <span className="font-bold">Booked by:</span>{" "}
          <span className="text-green-600 font-bold">Rajesh Hamal</span>
        </div>
        <div>
          <span className="font-bold">Event Title:</span>{" "}
          <span className="text-green-600 font-bold">Jyoti Magar Show</span>
        </div>
        <div>
          <span className="font-bold">Location:</span>{" "}
          <span className="text-green-600 font-bold">Bhrikuti Mandap</span>
        </div>
        <div>
          <span className="font-bold">Event Date:</span>{" "}
          <span className="text-green-600 font-bold">24-7-2025</span>
        </div>
      </div>

      <div
        className="
          w-[60px] h-[60px]
          sm:w-[70px] sm:h-[70px]
          md:w-[80px] md:h-[70px]
          xl:w-[90px] xl:h-[90px]
          xl:col-span-1 xl:justify-self-end
        "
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

            {/* Image part end */}
          </div>
        </div>
      </main>
    </>
  );
};

export default SuccessTicket;
