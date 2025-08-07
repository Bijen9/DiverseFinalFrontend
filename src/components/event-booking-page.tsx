"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import { Calendar, Clock, MapPin, Share2, ArrowRight, ChevronLeft } from "lucide-react"

interface Event {
  id: string
  title: string
  image: string
  status: string[]
  dateRange: string
  duration: string
  time: string
  overview: {
    description: string
    additional: string
  }
  tickets: Array<{
    id: number
    name: string
    price: number
  }>
  location: {
    name: string
    address: string
    fullAddress: string
    coordinates: { lat: number; lng: number }
  }
}

interface ExactEventBookingPageProps {
  event?: Event | null; // Added null and undefined check
}

const tabs = [
  { id: "overview", label: "Overview" },
  { id: "expect", label: "What to Expect from Event" },
  { id: "included", label: "What's Included" },
  { id: "bring", label: "What to bring" },
]

export default function ExactEventBookingPage({ event }: ExactEventBookingPageProps) {
  // Null check for the event prop
  if (!event) {
    return <div className="min-h-screen flex items-center justify-center text-gray-600">Event data not available.</div>;
  }

  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedTickets, setSelectedTickets] = useState<Record<number, number>>({})

  const handleTicketAdd = (ticketId: number) => {
    setSelectedTickets((prev) => ({
      ...prev,
      [ticketId]: (prev[ticketId] || 0) + 1,
    }))
  }

  const handleBookNow = () => {
    router.push("/gallery")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: event.title,
        text: `Check out this amazing event: ${event.title}`,
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      alert("Event link copied to clipboard!")
    }
  }

  const renderTabContent = () => {
    switch (activeTab) {
      case "overview":
        return (
          <div className="space-y-4">
            <p className="text-gray-700 leading-relaxed">{event.overview.description}</p>
            <p className="text-gray-700 leading-relaxed">{event.overview.additional}</p>
          </div>
        )
      case "expect":
        return (
          <div className="space-y-3">
            <ul className="space-y-2 text-gray-700">
              <li>• Forest bathing and mindfulness sessions</li>
              <li>• Guided hiking trails with experienced guides</li>
              <li>• Wild swimming in pristine mountain lakes</li>
              <li>• Evening campfire storytelling and bonding</li>
              <li>• Star gazing and night photography workshops</li>
              <li>• Wilderness survival skills training</li>
            </ul>
          </div>
        )
      case "included":
        return (
          <div className="space-y-3">
            <ul className="space-y-2 text-gray-700">
              <li>• Accommodation in comfortable tents</li>
              <li>• All meals and refreshments</li>
              <li>• Professional guide services</li>
              <li>• Safety equipment and first aid</li>
              <li>• Transportation to and from the site</li>
              <li>• Welcome pack with essentials</li>
            </ul>
          </div>
        )
      case "bring":
        return (
          <div className="space-y-3">
            <ul className="space-y-2 text-gray-700">
              <li>• Comfortable hiking boots</li>
              <li>• Weather-appropriate clothing</li>
              <li>• Personal water bottle</li>
              <li>• Sunscreen and insect repellent</li>
              <li>• Personal medications</li>
              <li>• Camera for capturing memories</li>
              <li>• Positive attitude and open mind!</li>
            </ul>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="min-h-screen pt-[5rem] bg-gray-100">

      {/* Breadcrumb Navigation */}
      <div className="bg-gray-100 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 sm:py-4">
          <div className="flex items-center text-xs sm:text-sm text-gray-600">
            <Link href="/events" className="flex items-center hover:text-gray-800 transition-colors">
              <ChevronLeft size={16} className="mr-1" />
              Events
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-800 truncate">
              Event: {event.id} {event.title}
            </span>
          </div>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full h-48 sm:h-64 md:h-80 lg:h-[500px]">
       <Image
          src={event?.image || "/default-event.jpg"}
          alt={event?.title || "Event Image"}
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Main Content with Floating Elements */}
      <div className="relative">
        {/* Floating Ticketing Section - Only floating on desktop */}
        <div className="hidden lg:block absolute left-0 right-0 z-20" style={{ top: "calc(-8rem + 5vh)" }}>
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
              {/* Empty space for left column alignment */}
              <div className="lg:col-span-3"></div>

              {/* Ticketing aligned with location column */}
              <div className="lg:col-span-2 flex justify-center">
                <div className="w-full bg-white rounded-lg p-6">
                  <h2 className="text-lg font-bold font-body text-gray-900 mb-4">Ticketing</h2>

                  <div className="space-y-3 mb-6">
                    {event.tickets.map((ticket) => (
                      <div key={ticket.id} className="flex items-center justify-between py-2">
                        <div className="flex-1">
                          <h3 className="font-medium text-gray-900 text-sm">{ticket.name}</h3>
                          <div className="flex items-baseline space-x-1">
                            <span className="text-base font-semibold text-gray-900">£ {ticket.price}</span>
                            <span className="text-xs text-gray-500">per person</span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleTicketAdd(ticket.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors flex items-center"
                        >
                          Add
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Book Now Button */}
                  <button
                    onClick={handleBookNow}
                    className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded font-medium transition-colors flex items-center justify-center text-sm"
                  >
                    Book Now
                    <ArrowRight size={14} className="ml-2" />
                  </button>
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
                  <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900 pr-4">{event.title}</h1>
                  <button
                    onClick={handleShare}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 flex-shrink-0"
                    aria-label="Share event"
                  >
                    <Share2 size={20} />
                  </button>
                </div>

                {/* Status Tags */}
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-4 sm:mb-8">
                  {event.status.map((status, index) => (
                    <span
                      key={index}
                      className={`px-2 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-medium ${
                        status === "Upcoming"
                          ? "bg-green-500 text-white"
                          : status === "Hot"
                            ? "bg-red-500 text-white"
                            : "bg-gray-100 text-gray-800"
                      }`}
                    >
                      {status}
                    </span>
                  ))}
                </div>

                {/* Date and Time Section */}
                <div className="mb-4 sm:mb-8">
                  <h2 className="text-base sm:text-lg font-bold font-body text-gray-900 mb-3 sm:mb-4">Date and Time</h2>
                  <div className="space-y-2 sm:space-y-3">
                    <div className="flex items-start">
                      <Calendar size={16} className="mr-3 text-gray-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <span className="text-sm sm:text-base text-gray-700">{event.dateRange}</span>
                        <p className="text-sm text-gray-700 mt-1">{event.duration}</p>
                      </div>
                    </div>
                    <div className="flex items-center">
                      <Clock size={16} className="mr-3 text-gray-500 flex-shrink-0" />
                      <span className="text-sm sm:text-base text-gray-700">{event.time}</span>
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
                <div className="text-sm sm:text-base">{renderTabContent()}</div>
              </div>
            </div>

            {/* Right Column - Location Section */}
            <div className="lg:col-span-2 space-y-4 sm:space-y-6">
              {/* Mobile Ticketing Section - Only visible on mobile */}
              <div className="lg:hidden bg-white rounded-lg p-4 sm:p-6">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-4">Ticketing</h2>

                <div className="space-y-3 mb-4 sm:mb-6">
                  {event.tickets.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-b-0"
                    >
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 text-sm">{ticket.name}</h3>
                        <div className="flex items-baseline space-x-1">
                          <span className="text-base font-semibold text-gray-900">£ {ticket.price}</span>
                          <span className="text-xs text-gray-500">per person</span>
                        </div>
                      </div>
                      <button
                        onClick={() => handleTicketAdd(ticket.id)}
                        className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm font-medium transition-colors"
                      >
                        Add
                      </button>
                    </div>
                  ))}
                </div>

                {/* Book Now Button */}
                <button
                  onClick={handleBookNow}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded font-medium transition-colors flex items-center justify-center text-sm"
                >
                  Book Now
                  <ArrowRight size={14} className="ml-2" />
                </button>
              </div>

              {/* Spacer with 5vh gap between ticketing and location - Desktop only */}
              <div className="lg:block hidden" style={{ height: "calc(12rem + 2vh)" }}></div>

              {/* Location Section */}
              <div className="bg-white rounded-lg p-4 sm:p-6 w-full">
                <h2 className="text-base sm:text-lg font-bold text-gray-900 mb-3 sm:mb-6">Location</h2>

                <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-6">
                  <div className="flex items-start">
                    <MapPin size={16} className="text-gray-500 mr-3 mt-0.5 flex-shrink-0" />
                    <div>
                      <span className="text-sm sm:text-base text-gray-700">{event.location.name}</span>
                      <p className="text-sm text-gray-700">{event.location.address}</p>
                      <p className="text-sm text-gray-600">{event.location.fullAddress}</p>
                    </div>
                  </div>
                </div>

                {/* Google Maps Embed */}
                <div className="w-full h-40 sm:h-48 bg-gray-200 rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.540943654408!2d${event.location.coordinates.lng}!3d${event.location.coordinates.lat}!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48767e24d8b3c6b5%3A0x5c5b8b8b8b8b8b8b!2s${encodeURIComponent(event.location.fullAddress)}!5e0!3m2!1sen!2suk`}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="Event Location Map"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
