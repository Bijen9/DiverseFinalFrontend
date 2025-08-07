"use client";

import { GetRequest } from "../plugins/https";
import React, { useEffect, useState } from "react";
import {Pagination} from "@mantine/core";

interface AnnouncementCardProps {
  title: string;
  date: string;
  description: any;
  imageUrl?: string;
}

const AnnouncementCard = ({
  title,
  date,
  description,
  imageUrl,
}: AnnouncementCardProps) => {
  return (
    <>
      <div className="flex flex-col w-full max-w-[75vw] mx-auto">
        <div className="bg-white rounded-lg shadow-sm p-6 flex flex-col gap-4 mb-4">
          {/* Header Section */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
            <h3 className="text-lg font-bold font-body text-black">{title}</h3>
            <div className="flex items-center gap-2 mt-2 sm:mt-0">
              <span className="text-sm text-black">{date}</span>
              <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
          </div>

          {/* Content Section */}
          <div className="flex flex-col sm:flex-row gap-4 items-start">
  <div className="flex-1 text-black text-justify prose prose-sm prose-p:m-0">
    <div dangerouslySetInnerHTML={{ __html: description }} />
  </div>

  {imageUrl && (
    <img
      src={imageUrl}
      alt={title}
      className="w-full sm:w-[100px] h-[70px] rounded-md object-cover "
    />
  )}
</div>

        </div>
      </div>
    </>
  );
};

const AnnouncementsPage = () => {
  const [activeTab, setActiveTab] = useState<"announcement" | "updates">(
    "announcement"
  );
  const [allItems, setAllItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 3;
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      try {
        const response = await GetRequest(`/announcements/type/${activeTab}?page=${page}&limit=${limit}`);
        setAllItems(response?.data.data);
        setTotalPages(response?.data?.totalPages || 1);
      } catch (error) {
        console.error("Failed to load announcements:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [page,activeTab]);

  const displayedItems = allItems.filter(
    (item) => item.type === activeTab.toUpperCase()
  );


  return (
    <div className="bg-[#E6F7E6] flex justify-center px-4 py-8">
      <div className="max-w-[75vw] w-full">
        {/* Tabs */}
        <div className="flex justify-center gap-2 mb-6 ">
          <button
            className={`px-4 py-2 rounded-full cursor-pointer font-bold text-sm sm:text-xl text-black ${
              activeTab === "announcement"
                ? "bg-white shadow-sm"
                : "bg-transparent hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("announcement")}
          >
            Announcements
          </button>
          
          <button
            className={`whitespace-nowrap px-4 py-2 cursor-pointer rounded-full font-bold text-sm sm:text-lg font-body text-black ${
              activeTab === "updates"
                ? "bg-white shadow-sm"
                : "bg-transparent hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("updates")}
          >
            Latest Updates
          </button>
        </div>

        {/* Data List */}
        {loading ? (
          <p className="text-center text-gray-500">Loading...</p>
        ) : displayedItems.length === 0 ? (
          <p className="text-center text-gray-500">No data found.</p>
        ) : (
          <div>
            {displayedItems.map((item, index) => (
              <AnnouncementCard
                key={index}
                title={item?.title}
                date={new Date(item?.created_at).toLocaleDateString()}
                description={item?.description}
                imageUrl={item?.image}
              />
            ))}
            <div className="flex justify-center mt-6">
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
          </div>
        )}
      </div>
    </div>
  );
};

export default AnnouncementsPage;
