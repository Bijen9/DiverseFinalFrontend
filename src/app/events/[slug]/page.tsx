"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Calendar,
  Clock,
  MapPin,
  Share2,
  ArrowRight,
  ChevronLeft,
} from "lucide-react";
import {
  APIAddToCart,
  APIClearCart,
  APIDeleteFromCart,
  APIGetSingleEvent,
} from "../../../api/event";
import showNotify from "../../../utils/notify";
import { getCookie } from "cookies-next";
import { GoogleLogin } from "../../../components/GoogleLogin";
import { GetRequest, PatchRequest, PutRequest } from "../../../plugins/https";
import { Button } from "@mantine/core";
import PastEvents from "../../../app/(admin)/admin/events/past-event/page";
import { generateTracker } from "../../../utils/helpers/generateMacAddress";

interface Event {
  id: string;
  title: string;
  image: string;
  status: string[];
  dateRange: string;
  duration: string;
  time: string;
  overview: {
    description: string;
    additional: string;
  };
  tickets: Array<{
    id: number;
    name: string;
    price: number;
  }>;
  location: {
    name: string;
    address: string;
    fullAddress: string;
    coordinates: { lat: number; lng: number };
  };
}

interface ExactEventBookingPageProps {
  event?: Event | null; // Added null and undefined check
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "expect", label: "What to Expect from Event" },
  { id: "included", label: "What's Included" },
  { id: "bring", label: "What to bring" },
];

export default function ExactEventBookingPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [event, setEvent] = useState<any>();
  const [ticketCounts, setTicketCounts] = useState<Record<string, number>>({});
  const [ticketChildCounts, setTicketChildCounts] = useState<
    Record<string, number>
  >({});
  const [cartItems, setCartItems] = useState<any[]>([]);

  const router = useRouter();
  const params = useParams();
  const slug = params?.slug;
  const uniqueIdentifier = getCookie("tracker");


  const fetchCartData = async () => {
    try {
      const cartTracker = getCookie("tracker")

      if(cartTracker){
      const res = await GetRequest(`/carts/all/${cartTracker}`);
      const cartData = res?.data?.data || [];
      setCartItems(cartData);
      const initialTicketCounts: Record<string, number> = {};
      const initialTicketChildCounts: Record<string, number> = {};

      cartData.forEach((item: any) => {
        const ticketId = item.ticket.id;
        initialTicketCounts[ticketId] = item.qty || 0;
        initialTicketChildCounts[ticketId] = item.child_qty || 0;
      });

      setTicketCounts(initialTicketCounts);
      setTicketChildCounts(initialTicketChildCounts);
      }

    } catch (error) {
      // console.error("Error fetching cart data:", error);
    }
  };

  useEffect(() => {
    fetchCartData();
  }, []);

  const getEventsDetails = async () => {
    try {
      if (slug) {
        const response = await APIGetSingleEvent(slug);
        setEvent(response?.data);
        console.log(response.data)
        
      }
    } catch (error: any) {
      showNotify("error", error);
      // console.error("Failed to fetch event items", error);
    }
  };

  useEffect(() => {
    getEventsDetails();
  }, []);
  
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
        return (
          <div className="space-y-4">
            <p
              className="text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: event?.overview }}
            />
          </div>
        );
      case "expect":
        return (
          <div
            className=" text-gray-700"
            dangerouslySetInnerHTML={{ __html: event?.what_to_expect }}
          />
        );
      case "included":
        return (
          <div
            className=" text-gray-700"
            dangerouslySetInnerHTML={{ __html: event?.whats_included }}
          />
        );
      case "bring":
        return (
          <div
            className=" text-gray-700"
            dangerouslySetInnerHTML={{ __html: event?.what_to_bring }}
          />
        );
      default:
        return null;
    }
  };

  const APIPatchCart = async (cartId: string, payload: any) => {
    const token = getCookie("token");
    return await PutRequest(`/carts/update/${cartId}`, payload, token);
  };

  const incrementTicket = async (ticket: any) => {
    generateTracker();
    try {
      // Call API to add to cart
      const uniqueIdentifier = getCookie("tracker");
      if (uniqueIdentifier) {
        const payload = {
          uniqueIdentifier: uniqueIdentifier,
          ticket: ticket.id,
          qty: 1,
        };
        await APIAddToCart(payload);
        await fetchCartData();
        showNotify("success", "added ticket to cart.");
      }

      // Update local state
    } catch (error: any) {
      //console.error(error);
      showNotify("error", error);
    }
  };

  const decrementTicket = async (ticket: any) => {
    const cartItem = cartItems.find((item) => item.ticket.id === ticket.id);
    if (!cartItem) return; // Cart item does not exist

    const currentQty = cartItem.qty || 0;
    const currentChildQty = cartItem.child_qty || 0;

    try {
      if (currentQty <= 1 && currentChildQty === 0) {
        // If qty becomes 0 and child_qty is already 0, delete cart
        await APIDeleteFromCart(cartItem.id);
      } else {
        // Else, patch to decrement qty
        await APIPatchCart(cartItem.id, {
          qty: currentQty - 1,
          child_qty: currentChildQty,
        });
      }

      await fetchCartData();

      showNotify("success", "Decreased ticket quantity.");
    } catch (error) {
      console.error(error);
      showNotify("error", "Failed to decrement ticket.");
    }
  };

  const incrementChildTicket = async (ticket: any) => {
    generateTracker();
    try {
      
      if (uniqueIdentifier) {
        const payload = {
          uniqueIdentifier: uniqueIdentifier,
          ticket: ticket.id,
          child_qty: 1,
        };
        await APIAddToCart(payload);
        await fetchCartData();
      showNotify("success", "Added child ticket to cart.");

      }

    } catch (error) {
      console.error(error);
      showNotify("error", "Failed to add child ticket to cart.");
    }
  };

  const handleClearCart = async () => {
    try {
      const response = await APIClearCart(uniqueIdentifier);
      await fetchCartData();
    } catch (e) {}
  };

  const decrementChildTicket = async (ticket: any) => {
    const cartItem = cartItems.find((item) => item.ticket.id === ticket.id);
    if (!cartItem) return;

    const currentQty = cartItem.qty || 0;
    const currentChildQty = cartItem.child_qty || 0;

    try {
      if (currentChildQty <= 1 && currentQty === 0) {
        // If child_qty becomes 0 and qty is already 0, delete cart
        await APIDeleteFromCart(cartItem.id);
      } else {
        // Else, patch to decrement child_qty
        await APIPatchCart(cartItem.id, {
          qty: currentQty,
          child_qty: currentChildQty - 1,
        });
      }

      // Update local state
      await fetchCartData();

      showNotify("success", "Decreased child ticket quantity.");
    } catch (error) {
      console.error(error);
      showNotify("error", "Failed to decrement child ticket.");
    }
  };

 const isTicketSalesStarted = (ticket: any) => {
  if (!ticket.sales_start || !ticket.start_time) return false;

  const [hour, minute] = ticket.start_time.split(":").map(Number);
  const salesStartDate = new Date(ticket.sales_start);
  salesStartDate.setHours(hour);
  salesStartDate.setMinutes(minute);
  salesStartDate.setSeconds(0);
  salesStartDate.setMilliseconds(0);

  return new Date() >= salesStartDate;
};

// 🔹 Utility: Get full Date object from ticket's sales date and sales_time/start_time
function getTicketStartDateTime(ticket: any): Date | null {
  if (!ticket.sales_start) return null;

  const salesDate = new Date(ticket.sales_start);
  const timeString = ticket.sales_time || ticket.start_time;
  if (!timeString) return salesDate;

  function parseTime12hTo24h(time12h: string | undefined | null) {
    if (!time12h) return null;
    let [time, modifier] = time12h.split(" ");
    if (!modifier) {
      const [h, m] = time.split(":").map(Number);
      return { hours: h, minutes: m };
    }

    let [hours, minutes] = time.split(":").map(Number);
    if (modifier.toUpperCase() === "PM" && hours !== 12) hours += 12;
    if (modifier.toUpperCase() === "AM" && hours === 12) hours = 0;
    return { hours, minutes };
  }

  const time = parseTime12hTo24h(timeString);
  if (!time) return salesDate;

  salesDate.setHours(time.hours);
  salesDate.setMinutes(time.minutes);
  salesDate.setSeconds(0);
  salesDate.setMilliseconds(0);

  return salesDate;
}
 const isEventStarted = (event: any): boolean => {
  const now = new Date();
  return event?.tickets?.some((ticket: any) => {
    const startDateTime = getTicketStartDateTime(ticket);
    return startDateTime ? now >= startDateTime : false;
  });
};
// const TicketSelector = ({ event, cartItems }: any) => {
//   const hasCartItems = cartItems.some(
//     (item: any) => (item.qty ?? 0) > 0 || (item.child_qty ?? 0) > 0
//   );

//   return (
//     <div className="space-y-4">
//       {event?.tickets?.map((ticket: any) => {
//         const startDateTime = getTicketStartDateTime(ticket);
//         const ticketSalesStarted = startDateTime
//           ? new Date() >= startDateTime
//           : false;

//         return (
//           ticketSalesStarted && (
//             <button
//               key={ticket.id}
//               onClick={() => {
//                 if (!hasCartItems) {
//                   showNotify("error", "Add something to your cart first!");
//                   return;
//                 }
//                 router.push("/cart");
//               }}
//               className="w-full bg-green-700 hover:bg-green-600 text-white py-2 px-4 rounded font-medium transition-colors flex items-center justify-center text-sm"
//             >
//               Book Now
//               <ArrowRight size={14} className="ml-2" />
//             </button>
//           )
//         );
//       })}
//     </div>
//   );
// };

const hasAnyTicketStarted = event?.tickets?.some((ticket: any) => {
  const startDateTime = getTicketStartDateTime(ticket);
  return startDateTime ? new Date() >= startDateTime : false;
});

  return (
    <div className="min-h-screen pt-[5rem] bg-gray-100">
      {!event ? (
        <div className="min-h-screen flex items-center justify-center text-gray-600">
          Event data not available.
        </div>
      ) : (
        <section>
          <div className="bg-gray-100 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-4">
              <div className="flex items-center text-xs sm:text-sm text-gray-600">
                <Link
                  href="/events"
                  className="flex items-center hover:text-gray-800 transition-colors"
                >
                  <ChevronLeft size={16} className="mr-1" />
                  Events
                </Link>
                <span className="mx-2">/</span>
                <span className="text-gray-800 truncate">
                  Event: {event?.event_title}
                </span>
              </div>
            </div>
          </div>

          <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[500px]">
            <Image
              src={event?.image}
              alt={event?.event_title || "Event Image"}
              fill
              className="object-cover"
              quality={100}
            />
          </div>

          {/* Main Content with Floating Elements */}
          <div className="relative">
            {/* Floating Ticketing Section - Only floating on desktop */}
            <div
              className={"hidden lg:block absolute left-0 right-0 z-20"}
              style={{ top: "calc(-8rem + 5vh)" }}
            >
              <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                  {/* Empty space for left column alignment */}
                  <div className="lg:col-span-3"></div>

                  {/* Ticketing aligned with location column */}
                
                    <div className="lg:col-span-2 flex justify-center">
                      <div className="w-full bg-white rounded-lg p-6">
                        <div className="flex justify-between text-lg font-bold text-gray-900 mb-4">
                          <span>
                            <h2 className="font-body font-bold">Ticketing</h2>
                          </span>
                          {cartItems?.length > 0 && (
                            <span className="flex justify-end">
                              <Button
                                color="red"
                                onClick={() => handleClearCart()}
                                bg={"red"}
                              >
                                Clear Cart
                              </Button>
                            </span>
                          )}
                        </div>

                        <div className="space-y-3 mb-4 sm:mb-6"> 
                          {event?.tickets.map((ticket: any) =>{

                            const startDateTime = getTicketStartDateTime(ticket);
const ticketSalesStarted = startDateTime ? new Date() >= startDateTime : false;
                            return (

                           
                            
                             (
                              <div
                                key={ticket.id}
                                className="flex flex-col py-2 border-b border-gray-100 last:border-b-0 space-y-2"
                              >
                                <div className="flex items-center justify-between">
                                  <div className="flex-1">
                                    <h3 className="font-medium text-gray-900 text-sm">
                                      {ticket?.ticket_heading}
                                    </h3>
                                    <div className="flex items-baseline space-x-1">
                                      {ticket.price === null ? (
  <span className="text-base font-semibold text-gray-900">
    Free
  </span>
) : (
  <>
    <span className="text-base font-semibold text-gray-900">
      £ {ticket?.price}
    </span>
    <span className="text-xs text-gray-500">
      per adult
    </span>
  </>
)}
                                    </div>

                                  </div>
                                  {
                                   ticketSalesStarted ? (
                                       <div className="flex items-center space-x-2">
                                    <span className="text-xs text-gray-600">
                                      Adult
                                    </span>
                                    <button
                                      onClick={() => decrementTicket(ticket)}
                                      className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-sm font-medium"
                                    >
                                      -
                                    </button>
                                    <span className="min-w-[20px] text-center">
                                      {ticketCounts[ticket.id] || 0}
                                    </span>
                                    <button
                                      onClick={() => incrementTicket(ticket)}
                                      className="bg-green-700 hover:bg-green-600 text-white px-2 py-1 rounded text-sm font-medium"
                                    >
                                      +
                                    </button>
                                  </div>
                                    ) : (
                                      <p className="text-wrap w-60 text-red-600">"Ticket booking will be available once the sales begins."</p>
                                    )
                                  }
                                 
                                </div>

                                {ticket?.price_for_child &&
                                  

                                    <div className="flex items-center justify-between">
                                      <div className="flex-1">
                                        <div className="flex items-baseline space-x-1">
{ticket.price === null ? (
  <span className="text-base font-semibold text-gray-900">
    Free
  </span>
) : (
  <>
    <span className="text-base font-semibold text-gray-900">
                                            £ {ticket?.price_for_child}
                                          </span>
                                          <span className="text-xs text-gray-500">
                                            per child
                                          </span>
  </>
)}
                                          
                                        </div>
                                      </div>

                                      {
                                        ticketSalesStarted && (
                                          <div className="flex items-center space-x-2">
                                        <span className="text-xs text-gray-600">
                                          Child
                                        </span>
                                        <button
                                          onClick={() =>
                                            decrementChildTicket(ticket)
                                          }
                                          className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-sm font-medium"
                                        >
                                          -
                                        </button>
                                        <span className="min-w-[20px] text-center">
                                          {ticketChildCounts[ticket.id] || 0}
                                        </span>
                                        <button
                                          onClick={() =>
                                            incrementChildTicket(ticket)
                                          }
                                          className="bg-green-700 hover:bg-green-600 text-white px-2 py-1 rounded text-sm font-medium"
                                        >
                                          +
                                        </button>
                                      </div>
                                        )
                                      }
                                      
                                    </div>
                                  }
                              </div>
                            ))}
                             )
                          }
                        </div>

                        {/* Book Now Button */}
                        
                       {hasAnyTicketStarted ? (
  <button
    onClick={() => router.push("/cart")}
    className="w-full bg-green-700 hover:bg-green-600 text-white py-2 px-4 rounded font-medium transition-colors flex items-center justify-center text-sm"
  >
    Book Now
    <ArrowRight size={14} className="ml-2" />
  </button>
) : (
  <p className="text-wrap text-red-600 text-sm text-center">
    Ticket booking will be available once the sales begins.
  </p>
)}

                        {/* <TicketSelector event={event} cartItems={cartItems} /> */}
                        
                      </div>
                    </div>
                 
                </div>
              </div>
            </div>

            {/* Main Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6 lg:py-8 pt-4">
              <div className="grid grid-cols-1 lg:grid-cols-5 gap-4 sm:gap-6 lg:gap-8">
                {/* Left Column - Event Details */}
                <div className="lg:col-span-3 space-y-4 sm:space-y-6">
                  {/* Event Title and Details */}
                  <div className="bg-white rounded-lg p-4 sm:p-6">
                    {/* Title and Share Button */}
                    <div className="flex items-start justify-between mb-3 sm:mb-6">
                      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold font-body text-gray-900 pr-4">
                        {event?.event_title}
                      </h1>
                      <button
                        onClick={handleShare}
                        className="text-gray-400 hover:text-gray-600 cursor-pointer p-1 "
                        aria-label="Share event"
                      >
                        <Share2 size={20} />
                      </button>
                    </div>

                    {/* Date and Time Section */}
                    <div className="mb-4 sm:mb-8">
                      <h2 className="text-base sm:text-lg font-bold font-body text-gray-900 mb-3 sm:mb-4">
                        Date and Time
                      </h2>
                      <div className="space-y-2 sm:space-y-3">
                        <div className="flex items-start">
                          <Calendar
                            size={16}
                            className="mr-3 text-gray-500 mt-0.5 flex-shrink-0"
                          />
                          <div>
                            <span className="text-sm sm:text-base text-gray-700">
                              {new Date(event?.start_date).toLocaleDateString()}
                              {event?.end_date &&
                                ` - ${new Date(
                                  event.end_date
                                ).toLocaleDateString()}`}
                            </span>
                            {/* <p className="text-sm text-gray-700 mt-1">{event.duration}</p> */}
                          </div>
                        </div>
                        <div className="flex items-center">
                          <Clock
                            size={16}
                            className="mr-3 text-gray-500 flex-shrink-0"
                          />
                          <span className="text-sm sm:text-base text-gray-700">
                            {event?.start_time}
                          </span> 
                        </div>
                      </div>
                    </div>

                    {/* Event Tabs */}
                    <div className="border-b border-gray-200 mb-3 sm:mb-6">
                      <nav className="flex space-x-4 sm:space-x-8 overflow-x-auto scrollbar-hide">
                        {tabs.map((tab) => (
                          <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`py-2 sm:py-3 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap flex-shrink-0 ${
                              activeTab === tab.id
                                ? "text-gray-900 border-gray-900"
                                : "text-gray-500 border-transparent hover:text-gray-700"
                            }`}
                          >
                            {tab.id === "overview" ? "Overview" : tab.label}
                          </button>
                        ))}
                      </nav>
                    </div>

                    {/* Tab Content */}
                    <div className="text-sm sm:text-base">
                      {renderTabContent()}
                    </div>
                  </div>
                </div>

                {/* Right Column - Location Section */}
                <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                  {/* Mobile Ticketing Section - Only visible on mobile */}
                  <div className="lg:hidden bg-white rounded-lg p-4 sm:p-6">
                    <h2 className="text-base sm:text-lg font-bold font-body text-gray-900 mb-3 sm:mb-4">
                      Ticketing
                    </h2>

                    <div className="space-y-3 mb-4 sm:mb-6">
  {event?.tickets?.map((ticket: any) => {
    const startDateTime = getTicketStartDateTime(ticket);
    const ticketSalesStarted = startDateTime ? new Date() >= startDateTime : false;

    return (
      <div
        key={ticket.id}
        className="flex flex-col py-2 border-b border-gray-100 last:border-b-0 space-y-2"
      >
        <div className="flex items-center justify-between">
          <div className="flex-1">
              <h3 className="font-medium text-gray-900 text-sm">
                  {ticket?.ticket_heading}
                </h3>
            {ticket.price === null ? (
              <span className="text-base font-semibold text-gray-900">Free</span>
            ) : (
              <>
              
                <div className="flex items-baseline space-x-1">
                  {ticket.price === null ? (
                    <span className="text-base font-semibold text-gray-900">Free</span>
                  ) : (
                    <>
                      <span className="text-base font-semibold text-gray-900">
                        £ {ticket?.price}
                      </span>
                      <span className="text-xs text-gray-500">per adult</span>
                    </>
                  )}
                </div>
              </>
            )}
          </div>

          {/* ✅ Adult ticket controls for this ticket only */}
          {ticketSalesStarted ? (
            <div className="flex items-center space-x-2">
              <span className="text-xs text-gray-600">Adult</span>
              <button
                onClick={() => decrementTicket(ticket)}
                className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-sm font-medium"
              >
                -
              </button>
              <span className="min-w-[20px] text-center">
                {ticketCounts[ticket.id] || 0}
              </span>
              <button
                onClick={() => incrementTicket(ticket)}
                className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-sm font-medium"
              >
                +
              </button>
            </div>
          ) : (
            <p className="text-wrap w-60 text-red-600 text-sm">
              Ticket booking will be available once the sales begins.
            </p>
          )}
        </div>

        {/* ✅ Child ticket section for this ticket only */}
        {ticket?.price_for_child && (
          <div className="flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-baseline space-x-1">
                <span className="text-base font-semibold text-gray-900">
                  £ {ticket?.price_for_child}
                </span>
                <span className="text-xs text-gray-500">per child</span>
              </div>
            </div>

            {ticketSalesStarted ? (
              <div className="flex items-center space-x-2">
                <span className="text-xs text-gray-600">Child</span>
                <button
                  onClick={() => decrementChildTicket(ticket)}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-2 py-1 rounded text-sm font-medium"
                >
                  -
                </button>
                <span className="min-w-[20px] text-center">
                  {ticketChildCounts[ticket.id] || 0}
                </span>
                <button
                  onClick={() => incrementChildTicket(ticket)}
                  className="bg-green-500 hover:bg-green-600 text-white px-2 py-1 rounded text-sm font-medium"
                >
                  +
                </button>
              </div>
            ) : (
              <p className="text-wrap w-60 text-red-600 text-sm">
                Ticket booking will be available once the sales begins.
              </p>
            )}
          </div>
        )}
      </div>
    );
  })}
</div>


                    {/* Book Now Button */}
                     {hasAnyTicketStarted ? (
  <button
    onClick={() => router.push("/cart")}
    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded font-medium transition-colors flex items-center justify-center text-sm"
  >
    Book Now
    <ArrowRight size={14} className="ml-2" />
  </button>
) : (
  <p className="text-wrap text-red-600 text-sm text-center">
    Ticket booking will be available once the sales begins.
  </p>
)}

                     
                  </div>

                  {/* Spacer with 5vh gap between ticketing and location - Desktop only */}
                  <div
                    className="lg:block hidden"
                    style={{ height: "calc(12rem + 2vh)" }}
                  ></div>

                  {/* Location Section */}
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

                    {/* Google Maps Embed */}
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
          </div>
        </section>
      )}
      {/* <PastEvents/> */}
    </div>
  );
}
