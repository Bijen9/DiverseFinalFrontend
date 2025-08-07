"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { GetRequest } from "../plugins/https";
import { usePathname } from "next/navigation";
import GalleryModal from "./GalleryModal";

// import YouTube from "react-youtube";

type GalleryItem = {
  id: string;
  title: string;
  thumbnailUrl: string;
  assetUrl: string;
  itemType: "IMAGE" | "VIDEO";
  category?: {
    id: string;
    name: string;
  };
};

type CategoryGroup = {
  [categoryId: string]: {
    name: string;
    items: GalleryItem[];
  };
};
function extractYouTubeId(url: string): string {
  const regExp = /(?:youtube\.com.*(?:\/|v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
  const match = url.match(regExp);
  return match ? match[1] : "";
}

export function GallerySection({ onModalToggle }: { onModalToggle?: (open: boolean) => void }) {
  const [galleryImages, setGalleryImages] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isMobileView, setIsMobileView] = useState(false);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  // const [videoId, setVideoId] = useState<null | string>(null);
  const [expandedCategories, setExpandedCategories] = useState<{
    [key: string]: boolean;
  }>({});

  const pathname = usePathname();
  const isGalleryPage = pathname === "/gallery";

 useEffect(() => {
   onModalToggle?.(!!selectedImage);
  const fetchGalleryData = async () => {
    try {
      const res = await GetRequest("/categories/galleries/active");
      const categories =  res?.data || [];
      console.log("Categories:", categories);
       console.log("Full API response:", res);

      const mediaItems = categories.flatMap((category: any) =>
        (category.galleries || []).map((gallery: any) => ({
          ...gallery,
          category: {
            id: category.id,
            name: category.name,
          },
        }))
      );

      setGalleryImages(mediaItems);
      console.log(mediaItems)
    } catch (error) {
      console.error("Failed to fetch gallery data:", error);
    } finally {
      setLoading(false);
    }
  };

  fetchGalleryData();
}, [selectedImage, onModalToggle]);




  useEffect(() => {
    const mediaQuery = window.matchMedia("(max-width: 640px)");

    setIsMobileView(mediaQuery.matches);

    const handleChange = (e: MediaQueryListEvent) => {
      setIsMobileView(e.matches);
    };

    mediaQuery.addEventListener("change", handleChange);

    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const isVideo = selectedImage?.startsWith("VIDEO::");
const videoId = isVideo && selectedImage
  ? extractYouTubeId(selectedImage.replace("VIDEO::", ""))
  : null;
  useEffect(() => {
    if (selectedImage) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    const isVideo = selectedImage?.startsWith("VIDEO::");
    // setVideoId(
    //   isVideo
    //     ? selectedImage
    //       ? extractYouTubeId(selectedImage.replace("VIDEO::", ""))
    //       : null
    //     : null
    // );

    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [selectedImage]);

  const toggleCategory = (categoryId: string) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  const groupedImages: CategoryGroup = galleryImages.reduce((acc, image) => {
    const categoryId = image.category?.id || "uncategorized";
    const categoryName = image.category?.name || "Uncategorized";

    if (!acc[categoryId]) {
      acc[categoryId] = {
        name: categoryName,
        items: [],
      };
    }
    acc[categoryId].items.push(image);
    return acc;
  }, {} as CategoryGroup);

  return (
    <section className="mb-12 w-full max-w-[87vw] mx-auto relative z-0">
      {isGalleryPage ? (
        <>
          <div className="relative mb-6 px-4 flex items-center justify-center">
            <h2 className="text-3xl sm:text-4xl font-normal font-header text-center">
              Gallery
            </h2>
          </div>

          <div className="px-4">
            {loading ? (
              <p className="text-center">Loading...</p>
            ) : (
              Object.entries(groupedImages).map(([categoryId, group]) => (
                <div key={categoryId} className="mb-10">
                  <h2 className="text-lg font-bold font-body mb-3">
                    {group.name}
                  </h2>
                  <div
                    className={
                      isMobileView
                        ? "grid grid-cols-2 gap-4"
                        : "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
                    }
                  >
                    {(expandedCategories[categoryId]
                      ? group.items
                      : group.items.slice(0, isMobileView ? 4 : 8)
                    ).map((item) => (
                      <div
                        key={item.id}
                        className="mb-4 cursor-pointer"
                        onClick={() =>
                          setSelectedImage(
                            item.itemType === "VIDEO"
                              ? `VIDEO::${item.assetUrl}`
                              : item.assetUrl || item.thumbnailUrl
                          )
                        }
                      >
                        <div className="w-full h-[200px] rounded-lg overflow-hidden">
                          <Image
                            src={item.thumbnailUrl || item.assetUrl}
                            alt={item.title}
                            width={300}
                            height={200}
                            className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                  {group.items.length > (isMobileView ? 4 : 8) && (
                    <div className="w-full mt-4 flex justify-center">
                      <button
                        onClick={() => toggleCategory(categoryId)}
                        className="inline-block px-4 py-2 border font-bold border-black text-black rounded hover:bg-gray-300 transition text-sm sm:text-base"
                      >
                        {expandedCategories[categoryId]
                          ? "See Less"
                          : "See All"}
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </>
      ) : (
        <>
          <div className="relative mt-5 mb-6 px-4 flex items-center justify-between">
            <h2 className="text-2xl sm:text-3xl font-normal font-header text-center">
              Gallery
            </h2>
            <a
              href="/gallery"
              className="text-black font-bold underline hover:text-[#E95E3B] transition"
            >
              View All
            </a>
          </div>
          {/* edit */}
          <div className="sm:hidden max-h-[400px] overflow-y-auto px-4">
            <div className="grid grid-cols-2 gap-4">
              {galleryImages.slice(0, 8).map((image) => (
                <div
                  className="w-full h-[200px] rounded-lg overflow-hidden"
                  key={image.id}
                >
                  <Image
                    src={image.thumbnailUrl || image.assetUrl}
                    alt={image.title}
                    width={300}
                    height={200}
                    className="w-full h-full rounded-lg object-cover transition-transform duration-300 hover:scale-105"
                    onClick={() => {
                      const isVideo = image.itemType === "VIDEO";
                      const videoId = isVideo
                        ? extractYouTubeId(image.assetUrl)
                        : null;
                      const thumbnailSrc = isVideo
                        ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                        : image.thumbnailUrl || image.assetUrl;

                      setSelectedImage(
                        isVideo
                          ? `VIDEO::${image.assetUrl}`
                          : image.assetUrl || image.thumbnailUrl
                      )
                    }}
                  />
                  
                </div>
              ))}
            </div>
          </div>

          <div className="px-4">
            <div className="hidden sm:block columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-3 ">
              {galleryImages.slice(0, 8).map((image) => {
                const isVideo = image.itemType === "VIDEO";
                const videoId = isVideo
                  ? extractYouTubeId(image.assetUrl)
                  : null;
                const thumbnailSrc = isVideo
                  ? `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`
                  : image.thumbnailUrl || image.assetUrl;

                return (
                  <div
                    key={image.id}
                    className="w-full h-[200px] rounded-lg overflow-hidden relative cursor-pointer"
                    onClick={() =>
                      setSelectedImage(
                        isVideo
                          ? `VIDEO::${image.assetUrl}`
                          : image.assetUrl || image.thumbnailUrl
                      )
                    }
                  >
                    <Image
                      src={thumbnailSrc}
                      alt={image.title}
                      width={300}
                      height={200}
                      className="w-full h-full rounded-lg object-cover transition-transform duration-300 hover:scale-105"
                      onClick={() =>
                        setSelectedImage(
                          isVideo
                            ? `VIDEO::${image.assetUrl}`
                            : image.assetUrl || image.thumbnailUrl
                        )
                      }
                    />
                    {isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="text-white text-4xl opacity-90 pointer-events-none">
                          ▶
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Modal Popup */}
    {/* {selectedImage && (
  <div 
    className="fixed inset-0 z-9999 bg-black/80 flex justify-center items-center px-4 p-4 pt-24 pb-24"
    onClick={() => setSelectedImage(null)}
  >
    <div
      className="relative w-full max-w-3xl aspect-video rounded-lg overflow-hidden"
      onClick={(e) => e.stopPropagation()}
    >
      {isVideo ? (
        <iframe
          className="w-full h-full rounded-lg"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&modestbranding=1&rel=0`}
          title="YouTube video player"
          frameBorder="0"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        ></iframe>
      ) : (
        <Image
          src={selectedImage}
          alt="Full View"
          fill
          className="rounded-lg object-cover"
          sizes="(max-width: 1024px) 100vw, 400px"
        />
      )}

      
      <button
        className="absolute top-2 right-2 text-white text-xl bg-black bg-opacity-50 rounded-full px-3 py-1 z-10"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedImage(null);
        }}
      >
        ✕
      </button>
    </div>
  </div>
)} */}
{selectedImage && (
  <GalleryModal
    selectedImage={selectedImage}
    isVideo={!!isVideo}
    videoId={videoId}
    onClose={() => setSelectedImage(null)}
  />
)}


    </section>
  );
}
