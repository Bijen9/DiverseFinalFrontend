"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { PostRequest, GetRequest } from "../../../../../../plugins/https";
import showNotify from "../../../../../../utils/notify";
import ImageUpload from "../../../../../../components/image-upload/ImageUpload";
import { useRouter } from "next/navigation";
type FormData = {
  videoTitle: string;
  youtubeVideoUrl: string;
  thumbnailUrl: string;
  categoryId: string;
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

const AddVideo = () => {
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
      categoryId: "",
    },
  });

  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const onSubmit = async (data: FormData) => {
    const payload = {
      title: data.videoTitle,
      assetUrl: data.youtubeVideoUrl,
      thumbnailUrl: data.thumbnailUrl,
      itemType: "VIDEO",
      categoryId: data.categoryId,
    };

    try {
      const response = await PostRequest("/gallery/add-gallery-item", payload);
      if (response?.statusCode === 201) {
        showNotify("success", "Video added to gallery successfully!");
        router.back();
        reset();
      } else {
        showNotify("error", "Failed to add video: " + response.message);
      }
    } catch (err) {
      console.error("Upload error:", err);
      showNotify("error", "Failed to add video to gallery.");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await GetRequest("/categories/active?page=1&limit=100");
      const filtered = res?.data?.data?.filter((item: any) => item.type === "GALLERY");
      setCategories(filtered || []);
    } catch (err) {
      showNotify("error", "Failed to load gallery categories.");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      {/* Breadcrumb */}
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/gallery"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          Gallery
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">Add Video</span>
      </div>

      <div className="font-semibold mt-10 mb-5">Add Gallery Video</div>

      <div className="border-2 border-solid border-gray-200 rounded-md max-w-2xl">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4 w-auto">
          {/* Category Dropdown */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Gallery Category
            </label>
            <Controller
              name="categoryId"
              control={control}
              rules={{
                required: "Category is required",
                pattern: {
                  value: /^[0-9a-fA-F-]{36}$/,
                  message: "Invalid UUID",
                },
              }}
              render={({ field }) => (
                <select
                  {...field}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select a category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
              )}
            />
            {errors.categoryId && (
              <p className="text-red-600 text-sm mt-1">{errors.categoryId.message}</p>
            )}
          </div>

          {/* Text Inputs */}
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

          {/* Thumbnail Upload */}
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
             <div className="grid grid-cols-1 px-2 text-gray-400 pt-2">
                 <span>
                  <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                  Recommended image size: 2160 x 1080px</span>
                 <span>
                   <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                  Maximum file size: 10MB</span>
                
                </div> 
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-500 disabled:opacity-50"
          >
            {loading ? "Uploading..." : "Upload"}
          </button>
        </form>
      </div>
    </>
  );
};

export default AddVideo;
