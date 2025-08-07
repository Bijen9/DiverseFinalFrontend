"use client";

import React, { useEffect, useState } from "react";
import { Image } from "@mantine/core";
import { GetRequest } from "../../../plugins/https";
import { useParams } from "next/navigation";

const Blogs = () => {
  const params = useParams(); 
  const slug = params?.slug as string; 
  const [blogDetails, setBlogDetails] = useState<any>();

  const getSingleBlog = async () => {
    try {
      const res = await GetRequest(`blogs/one/${slug}`);
      setBlogDetails(res?.data);
    } catch (error) {
      console.error("Failed to fetch blog:", error);
    }
  };

  useEffect(() => {
    if (slug) {
      getSingleBlog();
    }
  }, [slug]); 

  return (
    <div className="min-h-screen bg-[#F3F3F3] pt-28 p-4 sm:p-6 md:p-8 overflow-x-hidden sm:mt-14 mt-0">
      <section className="bg-white sm:w-[80%] w-full mx-auto rounded-lg p-6 shadow-md">
        <div className="font-bold text-sm sm:text-base text-gray-500 pb-4">
          Blog
        </div>

        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-4">
          {blogDetails?.blog_title}
        </h1>

        <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] rounded mb-4 overflow-hidden">
          <Image
            src={blogDetails?.blog_image}
            alt={blogDetails?.blog_title}
            width={1200}
            height={600}
            className="w-full h-full object-cover rounded"
          />
        </div>

        <p
          className="mt-2 mb-6 text-justify text-sm sm:text-base text-gray-800 leading-relaxed"
          dangerouslySetInnerHTML={{
            __html: blogDetails?.blog_description,
          }}
        />
      </section>
    </div>
  );
};

export default Blogs;
