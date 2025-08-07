// "use client";

// import React, { useEffect, useState } from "react";
// import { Button } from "@mantine/core";
// import Image from "next/image";
// import BlogsSection from "@/components/BlogsSectionCard";
// import showNotify from "@/utils/notify";
// import { APIGetAllCategory } from "@/api/category";
// import { GetRequest } from "@/plugins/https";

// Utility to strip HTML tags from description
function stripHtmlTags(html: string): string {
  return html.replace(/<[^>]*>?/gm, "");
}

const Blogs = () => {
//   const [blogs, setBlogs] = useState<any[]>([]);
//   const [filteredBlogs , setFilteredBlogs] = useState<any>([])
//   const [categories, setCategories] = useState<any[]>([]);
//   const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

//   const getAllActiveCategories = async () => {
//   try {
//     const response = await APIGetAllCategory();
//     const data = Array.isArray(response?.data) ? response.data : [];
//     setCategories(data);
//   } catch (e: any) {
//     showNotify("error", e?.message || "Failed to load categories");
//   }
// };

//    const fetchBlogs = async () => {
//       try {
//         const res = await GetRequest("/blogs/active");
//         setBlogs(res?.data?.data || []);
//       } catch (error) {
//         console.error("Failed to fetch blogs:", error);
//       }
//     };

//     const selectedCategoriesBlogs = () => {
//       const filtered = blogs?.filter(blog => blog?.category?.id === selectedCategory) 
//       setFilteredBlogs(filtered[0])
//     }
//     useEffect(()=>{
//       selectedCategoriesBlogs()
//     },[selectedCategory])
//   // Fetch categories once on mount
//   useEffect(() => {
//     fetchBlogs();
//   }, []);

//   useEffect(()=> {
//     getAllActiveCategories();
//   }, [])

//   const filteredFeaturedBlog = selectedCategory
//     ? blogs.find((blog) => {
//         const title = blog.blog_title?.toLowerCase() || "";
//         const description = stripHtmlTags(blog.blog_description || "").toLowerCase();
//         const category = selectedCategory.toLowerCase();

//         return category
//           .split(" ")
//           .some((word) => word && (title.includes(word) || description.includes(word)));
//       })
//     : blogs[0];

  return (
    <div className="flex flex-wrap min-h-screen bg-[#F3F3F3] pt-28  md:pt-28 p-4 sm:p-6 md:p-8 overflow-x-hidden">
      <div className="flex flex-col lg:flex-row gap-6 w-full ">

        
    {/* {
      filteredBlogs ? 
        <section className="bg-white w-full lg:w-2/3 rounded-lg p-6 shadow-md">
          <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] rounded mb-4 overflow-hidden">
            {filteredBlogs?.blog_image && (
              <Image
                src={filteredBlogs.blog_image}
                alt="Featured blog"
                width={1200}
                height={600}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">
            {filteredBlogs?.blog_title}
          </h2>

          <p
            className="text-black text-sm sm:text-base md:text-lg"
            dangerouslySetInnerHTML={{
              __html: filteredBlogs?.blog_description || "",
            }}
          />
        </section>:        <section className="bg-white w-full lg:w-2/3 rounded-lg p-6 shadow-md">
          <div className="w-full h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] rounded mb-4 overflow-hidden">
            {filteredFeaturedBlog?.blog_image && (
              <Image
                src={filteredFeaturedBlog.blog_image}
                alt="Featured blog"
                width={1200}
                height={600}
                className="w-full h-full object-cover"
              />
            )}
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-black mb-2">
            {filteredFeaturedBlog?.blog_title}
          </h2>

          <p
            className="text-black text-sm sm:text-base md:text-lg"
            dangerouslySetInnerHTML={{
              __html: filteredFeaturedBlog?.blog_description || "",
            }}
          />
        </section>
    } */}

        {/* <div className="flex flex-col w-full lg:w-1/3">
          <h3 className="text-lg sm:text-xl md:text-2xl font-bold font-body text-black mb-4">
            Categories
          </h3>

          <div className="grid grid-cols-2 gap-3 max-w-full">
            {categories.filter((cat:any)=> cat.blogs && cat.blogs.length > 0)?.map((cat: any, index: any) => (
              <button
                key={index}
                onClick={() =>
                  setSelectedCategory(
                    selectedCategory === cat.name ? null : cat.id
                  )
                }
                className={`w-full h-14 text-md font-medium rounded-lg ${
                  selectedCategory === cat.name
                    ? "bg-green-500 text-white"
                    : "bg-green-100 text-black hover:bg-green-200"
                } transition duration-200 shadow hover:shadow-md flex items-center justify-center text-center`}
              >
                {cat?.name}
              </button>
            ))}
          </div>
        </div> */}
      </div>

      <div className="mt-10 w-full">
        {/* <BlogsSection /> */}
      </div>
    </div>
  );
};

export default Blogs;
