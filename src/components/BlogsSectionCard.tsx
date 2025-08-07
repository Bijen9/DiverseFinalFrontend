"use client";

import React, { useEffect, useState } from "react";
import BlogCard from "../components/BlogCard";
import Link from "next/link";
import { GetRequest } from "../plugins/https";
import { usePathname } from "next/navigation";
import {Pagination} from "@mantine/core";

const BlogsSectionCard = ({ className = " " }: { className?: string }) => {
  const [blogs, setBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname()
  const [page, setPage] = useState(1);
  const limit = 6;
  const [totalPages, setTotalPages] = useState(1);
  const isBlogPage = pathname === '/blogs'

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const res = await GetRequest(`/blogs/active?page=${page}&limit=${limit}`);
        setBlogs(res?.data.data || []);
        setTotalPages(res?.data?.totalPages || 1);

      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [page]);

  return (
    
      <div className={`py-12 ${className}`}> 
       {!isBlogPage ? (
  <>
  <div className="w-full max-w-[87vw] px-[3vw] md:px-[1vw] mx-auto">

 
    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl mb-4 sm:text-3xl md:text-3xl font-normal font-header text-black">
        
        Blogs
      </h2>
      <Link
        href="/blogs"
        className="text-sm sm:text-base md:text-md font-bold underline text-black hover:text-[#E95E3B] transition"
      >
        View all
      </Link>
    </div>

    {loading ? (
      <p className="text-center text-gray-500">Loading...</p>
    ) : blogs.length === 0 ? (
      <p className="text-center text-gray-400">No blogs found.</p>
    ) : (
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-4">
        {blogs.slice(0,4).map((blog, index) => (
          <BlogCard
            key={index}
            title={blog.blog_title}
            description={blog.blog_description.replace(/<[^>]+>/g, "")}
            image={
              blog.blog_image ||
              "https://via.placeholder.com/600x400?text=No+Image"
            }
            slug={blog.blog_slug}
          />
        ))}
      </div>
    )}
     </div>
  </>
) : (
  <>
    <div className="w-full max-w-[87vw] px-[1vw] lg:px-[1vw] mx-auto">
  <h2 className="flex text-xl lg:-ml-20 mb-4 sm:text-3xl lg:text-3xl font-bold font-body text-black">
    Recent Blogs
  </h2>

  {loading ? (
    <p className="text-center text-gray-500">Loading...</p>
  ) : blogs.length === 0 ? (
    <p className="text-center text-gray-400">No blogs found.</p>
  ) : (
    <div className="w-full lg:max-w-[132vh] lg:-ml-20 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
      {blogs.map((blog, index) => (
        <BlogCard
          key={index}
          title={blog.blog_title}
          description={blog.blog_description.replace(/<[^>]+>/g, "")}
          image={
            blog.blog_image ||
            "https://via.placeholder.com/600x400?text=No+Image"
          }
          slug={blog.blog_slug}
        />
      ))}
    </div>
  )}
</div>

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
  </>
)}
       
      </div>
    
  );
};

export default BlogsSectionCard;
