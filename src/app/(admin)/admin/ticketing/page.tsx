"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { GetRequest } from "../../../../plugins/https";
import { Pagination } from "@mantine/core";
import Image from "next/image";

// Card Component
const EventItemPurched = ({ events }: any) => {
  return (
    <main>
      {events?.map((val: any, idx: number) => (
        <div
          key={idx}
          className="bg-white rounded-lg font-body shadow-sm p-6 grid sm:grid-cols-3 grid-cols-1 items-center gap-8 mb-4 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center">
            {val?.event?.image ? (
              <Image
                height={1024}
                width={1024}
                src={val.event.image}
                alt={val.ticket_heading}
                className="w-16 h-16 object-cover rounded-md mr-6 flex-shrink-0"
              />
            ) : (
              <div className="w-16 h-16 bg-gray-200 rounded-md mr-6 flex-shrink-0 flex items-center justify-center text-sm text-gray-500">
                No Image
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-semibold font-body text-black text-lg mb-1 truncate">
                {val.ticket_heading}
              </h3>
              <p className="font-body text-black text-sm">
                Event date: {val?.created_at}
              </p>
              <span
                className={`font-medium text-sm ${
                  val?.event?.isActive ? "text-green-600" : "text-red-600"
                }`}
              >
                Status: {val?.event?.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          </div>

          <div className="text-left flex flex-col gap-y-3">
            <p className="text-sm font-body text-black font-medium">
              Total number of Ticket
            </p>
            <span className="text-sm font-body text-black font-medium">
              {val.total_quantity}
            </span>
          </div>

          <div className="text-left flex flex-col gap-y-3">
            <p className="text-sm font-body text-black font-medium">
              Ticket Sold
            </p>
            <span className="text-xl font-semibold font-body text-black">
              {val.tickets_sold || 0}
            </span>
          </div>
        </div>
      ))}
    </main>
  );
};

const TicketingComponent = () => {
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activePage, setActivePage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const limit = 6;

  const fetchEventTickets = async (page = 1) => {
    setLoading(true);
    try {
      const response = await GetRequest(`/tickets?limit=${limit}&page=${page}`);
      setTickets(response?.data?.data || []);
      setTotalPages(response?.data?.totalPages || 1);
    } catch (error) {
      console.error("Failed to fetch tickets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEventTickets(activePage);
  }, [activePage]);

  return (
    <>
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-body text-black">Ticketing</h1>
      </div>

      {/* Events List */}
      <section className="mb-12">
        {loading ? (
          <p className="text-center text-gray-600">Loading events...</p>
        ) : tickets.length === 0 ? (
          <p className="text-center text-gray-500">No events found.</p>
        ) : (
          <>
            <div className="space-y-4">
              <EventItemPurched events={tickets} />
            </div>

            <Pagination
              className="flex justify-center mt-10"
              total={totalPages}
              value={activePage}
              onChange={setActivePage}
              size="sm"
             
            />
          </>
        )}
      </section>
    </>
  );
};

export default TicketingComponent;
