"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { GetRequest, PostRequest, PatchRequest, DeleteRequest } from "../../../../../plugins/https";
import { usePathname, useRouter } from "next/navigation";
import { handleImageCompression } from "../../../../../components/image-upload/imageCompression";
import { APIAddVideoInEvent, APIBulkUploadImages, APIDeteteGallery, APIToggleGalleryActiveStatus, APIUpdateEvent } from "../../../../../api/event";
import showNotify from "../../../../../utils/notify";
import { Dropzone, MIME_TYPES } from "@mantine/dropzone";
import { ArrowUpFromLine, Trash2, ToggleLeft, ToggleRight, Edit } from "lucide-react";
import { Button, Tabs } from "@mantine/core";
import { Controller, useForm } from "react-hook-form";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";
import CustomSunEditor from "../../../../../components/CustomSunEditor";
import { EventsDTO } from "../../../../../utils/eventsDTO";

type GalleryItem = {
  id: string;
  title: string;
  thumbnailUrl: string;
  assetUrl: string;
  isActive: boolean;
  itemType: string;
};

type FormData = {
  videoTitle: string;
  youtubeVideoUrl: string;
  thumbnailUrl: string;
};

const FormInput = ({
  label,
  name,
  control,
  error,
  type = "text",
  placeholder,
}: {
  label: string;
  name: keyof FormData;
  control: any;
  error?: string;
  type?: string;
  placeholder?: string;
}) => (
  <div className="mb-4">
    <label
      htmlFor={name}
      className="block text-sm font-semibold text-gray-700 mb-1"
    >
      {label}
    </label>
    <Controller
      name={name}
      control={control}
      rules={{ required: `${label} is required` }}
      render={({ field }) => (
        <input
          id={name}
          {...field}
          type={type}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      )}
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);

const Gallery = ({ params }: any) => {
  const [galleryItems, setGalleryItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<string | null>("images");
  const [editingVideoId, setEditingVideoId] = useState<string | null>(null);
  const [description, setDescription] = useState<any>();
  const [eventDetails, setEventDetails] = useState<any>();
  const router = useRouter();

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues,
  } = useForm<FormData>({
    defaultValues: {
      videoTitle: "",
      youtubeVideoUrl: "",
      thumbnailUrl: "",
    },
  });

  const fetchGalleryData = async () => {
    try {
      const res = await GetRequest(`/gallery/all/past/${params?.eventId}`);
      setGalleryItems(res?.data || []);
    } catch (error) {
      console.error("Failed to fetch gallery data:", error);
    } finally {
      setLoading(false);
    }
  };

    const getEventsDetails = async () => {
      try {
        const response = await GetRequest(`events/one/${params?.eventId}`);
        setEventDetails(response?.data)
        setDescription(response?.data?.pastEvent_description)
      
      } catch (error) {
        console.error("Failed to fetch event items", error);
      }
    };


  useEffect(() => {
    fetchGalleryData();
    getEventsDetails()
  }, [params]);

  const uploadImages = useCallback(
    async (files: File[]) => {
      setLoading(true);
      const appId: any = process.env.NEXT_PUBLIC_IMAGE_APP_ID;
      const formData = new FormData();
      formData.append("appId", appId);
      formData.append("fileType", "PUBLIC");
      formData.append("userId", "1");

      try {
        const compressedFiles = await Promise.all(
          files.map(async (file) => {
            if (file?.type?.startsWith("image/")) {
              return await handleImageCompression(file);
            }
            return file;
          })
        );

        compressedFiles.forEach((file: any) => formData.append("images", file));

        const response = await fetch("https://image.ktmbees.com/storeMultipleImages", {
          method: "POST",
          body: formData,
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `Status: ${response.status}`);
        }

        const respJson = await response.json();
        const newImageUrls = respJson.data.map((result: any) => result.location);

        await APIBulkUploadImages(params?.eventId, newImageUrls);
        showNotify("success", "Images uploaded successfully");
        await fetchGalleryData();
      } catch (error: any) {
        console.error("Upload error:", error);
        showNotify("error", error.message || "Upload failed");
      } finally {
        setLoading(false);
      }
    },
    [params]
  );

  const onVideoSubmit = async (data: FormData) => {
    const payload = {
      title: data.videoTitle,
      assetUrl: data.youtubeVideoUrl,
      thumbnailUrl: data.thumbnailUrl,
      itemType: "VIDEO",
    };

    try {
      setLoading(true);
      if (editingVideoId) {
        // Update existing video
        await PatchRequest(`/gallery/${editingVideoId}`, payload);
        showNotify("success", "Video updated successfully!");
      } else {
        // Create new video
        const response = await APIAddVideoInEvent(params?.eventId, payload);
        if (response?.statusCode === 201) {
          showNotify("success", "Video added to gallery successfully!");
        } else {
          showNotify("error", "Failed to add video: " + response.message);
        }
      }
      await fetchGalleryData();
      reset();
      setEditingVideoId(null);
      setActiveTab("images");
    } catch (err) {
      console.error("Video error:", err);
      showNotify("error", editingVideoId ? "Failed to update video." : "Failed to add video to gallery.");
    } finally {
      setLoading(false);
    }
  };

  const editVideo = (item: GalleryItem) => {
    setEditingVideoId(item.id);
    setValue("videoTitle", item.title);
    setValue("youtubeVideoUrl", item.assetUrl);
    setValue("thumbnailUrl", item.thumbnailUrl);
    setActiveTab("videos");
  };

  const toggleItemStatus = async (id: string, currentStatus: boolean) => {
    try {
      setLoading(true);
      await APIToggleGalleryActiveStatus(id);
      await fetchGalleryData();
      showNotify("success", `Item ${currentStatus ? "deactivated" : "activated"} successfully`);
    } catch (error: any) {
      console.error("Toggle status error:", error);
      showNotify("error", error.message || "Failed to toggle status");
    } finally {
      setLoading(false);
    }
  };

  const deleteItem = async (id: string) => {
    if (!confirm("Are you sure you want to delete this item?")) return;

    try {
      setLoading(true);
      await APIDeteteGallery(id);
      await fetchGalleryData();
      showNotify("success", "Item deleted successfully");
    } catch (error: any) {
      console.error("Delete error:", error);
      showNotify("error", error.message || "Failed to delete item");
    } finally {
      setLoading(false);
    }
  };

  // Filter gallery items based on active tab
  const filteredGalleryItems = galleryItems.filter((item) =>
    activeTab === "images" ? item.itemType === "IMAGE" : item.itemType === "VIDEO"
  );

    const updateDescription=async()=>{
    try {
      setLoading(true)
      if(eventDetails){
        const formattedData = EventsDTO.pastEvent(eventDetails,description)
      const res = await APIUpdateEvent(params?.eventId,formattedData);
      setLoading(false)

      showNotify("success", "Past Event Updated successfully!");


      }
      
    } catch (error:any) {
      showNotify("success", error);

      setLoading(false)
      
    }
  }

  return (
    <section className="pt-[2rem] mb-12 w-full max-w-[87vw] mx-auto">
      <p className="flex justify-start">
        <Button onClick={() => router.back()}>Back</Button>
      </p>
      <div className="relative mb-6 px-4 flex items-center justify-center">
        <h2 className="text-2xl sm:text-3xl font-normal font-header text-center">
          Past Event 
        </h2>
       
      </div>

      <Tabs value={activeTab} onChange={setActiveTab} className="mt-6">
        <Tabs.List>
          <Tabs.Tab value="images">Image Upload</Tabs.Tab>
          <Tabs.Tab value="videos">Video Upload</Tabs.Tab>
          <Tabs.Tab value="description">Description</Tabs.Tab>
        </Tabs.List>

        <Tabs.Panel value="images" pt="xs">
          <Dropzone
            onDrop={uploadImages}
            onReject={() => {
              showNotify("error", "Only PNG, JPEG, SVG allowed");
            }}
            unstyled
            accept={[MIME_TYPES.png, MIME_TYPES.jpeg, MIME_TYPES.svg]}
            multiple
            className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-xl p-8 border-2 border-dashed border-indigo-200 hover:border-indigo-400 transition-colors duration-300 shadow-sm"
          >
            <div className="flex flex-col items-center space-y-2">
              <ArrowUpFromLine size={28} color="#4F46E5" className="animate-bounce" />
              <div className="text-gray-800 font-semibold text-base">
                Drag and drop images here or click to upload
              </div>
              <div className="text-gray-500 text-xs">
                Supports PNG, JPEG, and SVG files
              </div>
            </div>
          </Dropzone>
        </Tabs.Panel>

        <Tabs.Panel value="videos" pt="xs">
          <div className="border-2 border-solid border-gray-200 rounded-md max-w-2xl p-4">
            <form onSubmit={handleSubmit(onVideoSubmit)}>
              <FormInput
                label="Video Title"
                name="videoTitle"
                control={control}
                error={errors.videoTitle?.message}
                placeholder="e.g. Visit Nepal 2025"
              />

              <FormInput
                label="YouTube Video URL"
                name="youtubeVideoUrl"
                control={control}
                error={errors.youtubeVideoUrl?.message}
                placeholder="https://www.youtube.com/watch?v=XXXXXXX"
              />

              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Thumbnail Image
                </label>
                <ImageUpload
                  control={control}
                  setValue={setValue}
                  getValues={getValues}
                  errors={errors}
                  handleLoading={setLoading}
                  value="thumbnailUrl"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? "Processing..." : editingVideoId ? "Update Video" : "Upload Video"}
              </button>
            </form>
          </div>
        </Tabs.Panel>
        <Tabs.Panel value="description" pt="xs">
          <div className="border-2 border-solid border-gray-200 rounded-md max-w-2xl p-4">
            <form onSubmit={handleSubmit(onVideoSubmit)}>
  
                  <CustomSunEditor
                    value={description}
                    onChange={setDescription}
                  />



              <button
                onClick={updateDescription}
                disabled={loading}
                className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
              >
                {loading ? "Processing..." : description == "" ?  "Add Description": "Update Description"}
              </button>
            </form>
          </div>
        </Tabs.Panel>
      </Tabs>

      {loading ? (
        <p className="text-center">Loading...</p>
      ) : filteredGalleryItems.length === 0 ? (
        <p className="text-center">No {activeTab === "images" ? "images" : "videos"} available.</p>
      ) : (
        <div className="columns-1 pt-10 sm:columns-2 md:columns-3 lg:columns-4 gap-4 px-4">
          {filteredGalleryItems.map((item) => (
            <div key={item.id} className="mb-4 break-inside-avoid relative group">
              <Image
                src={item.thumbnailUrl || item.assetUrl}
                alt={item.title}
                width={1024}
                height={1024}
                sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                className={`w-full h-auto rounded-lg ${!item.isActive ? 'opacity-50' : ''}`}
                style={{ objectFit: "cover" }}
              />
              <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-2">
                {item.itemType === "VIDEO" && (
                  <button
                    onClick={() => editVideo(item)}
                    className="p-2 bg-white rounded-full shadow-md"
                    title="Edit Video"
                  >
                    <Edit size={20} color="#4F46E5" />
                  </button>
                )}
                <button
                  onClick={() => toggleItemStatus(item.id, item.isActive)}
                  className="p-2 bg-white rounded-full shadow-md"
                  title={item.isActive ? "Deactivate" : "Activate"}
                >
                  {item.isActive ? (
                    <ToggleRight size={20} color="#4F46E5" />
                  ) : (
                    <ToggleLeft size={20} color="#EF4444" />
                  )}
                </button>
                <button
                  onClick={() => deleteItem(item.id)}
                  className="p-2 bg-white rounded-full shadow-md"
                  title="Delete"
                >
                  <Trash2 size={20} color="#EF4444" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Gallery;