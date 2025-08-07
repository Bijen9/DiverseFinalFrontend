"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { GetRequest, PatchRequest } from "../../../../../../plugins/https";
import showNotify from "../../../../../../utils/notify";
import { useParams, useRouter } from "next/navigation";
import ImageUpload from "../../../../../../components/image-upload/ImageUpload";

type FormData = {
  imageTitle: string;
  imageUrl: string;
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
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      {label}
    </label>
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <input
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

const UpdateImage = () => {
  const router = useRouter();
  const { id } = useParams();
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    getValues,
  } = useForm<FormData>({
    defaultValues: {
      imageTitle: "",
      imageUrl: "",
      categoryId: "",
    },
  });

  useEffect(() => {
    const fetchCategoriesAndImage = async () => {
      try {
        setLoading(true);

        // Fetch categories and filter only gallery type
        const categoriesRes = await GetRequest("/categories/active?page=1&limit=100");
        const filteredCategories =
          categoriesRes?.data?.data?.filter((cat: any) => cat.type === "GALLERY") || [];
        setCategories(filteredCategories);

        // Fetch image data by id
        const imageRes = await GetRequest(`/gallery/one/${id}`);
        const imageData = imageRes?.data;

        // Reset form with image data and categoryId
        reset({
          imageTitle: imageData?.title || "",
          imageUrl: imageData?.assetUrl || "",
          categoryId: imageData?.categoryId || "",
        });

        // Explicitly set categoryId if valid
        if (
          imageData?.categoryId &&
          filteredCategories.some((c: any) => c.id === imageData.categoryId)
        ) {
          setValue("categoryId", imageData.categoryId);
        }
      } catch (error) {
        console.error("Failed to fetch image or categories:", error);
        showNotify("error", "Failed to fetch initial data.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchCategoriesAndImage();
    }
  }, [id, reset, setValue]);

  const onSubmit = async (data: FormData) => {
    const payload = {
      title: data.imageTitle,
      assetUrl: data.imageUrl,
      thumbnailUrl: data.imageUrl,
      itemType: "IMAGE",
      categoryId: data.categoryId,
    };

    try {
      await PatchRequest(`/gallery/${id}`, payload);
      showNotify("success", "Gallery image updated successfully!");
      router.back();
    } catch (err) {
      console.error(err);
      showNotify("error", "Failed to update image.");
    }
  };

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
        <span className="text-gray-800 truncate font-semibold">Edit Image</span>
      </div>

      {/* Heading */}
      <div className="font-semibold mt-10 mb-5 text-lg">Edit Gallery Item</div>

      <div className="border-2 border-gray-200 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <div className="grid sm:grid-cols-2 gap-6">
            {/* Image Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Add Image
              </label>
              <ImageUpload
                control={control}
                setValue={setValue}
                getValues={getValues}
                errors={errors}
                handleLoading={setLoading}
                value="imageUrl"
              />
            </div>

            {/* Form Inputs */}
            <div className="flex flex-col gap-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Gallery Category
                </label>
                <Controller
                  name="categoryId"
                  control={control}
                  rules={{
                    required: "Category is required",
                    validate: (value) =>
                      categories.some((cat) => cat.id === value) ||
                      "Invalid category selected",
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
                  <p className="text-red-600 text-sm mt-1">
                    {errors.categoryId.message}
                  </p>
                )}
              </div>

              <FormInput
                label="Image Title"
                name="imageTitle"
                control={control}
                error={errors.imageTitle?.message}
                placeholder="e.g. Mountain Sunrise"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? "Updating..." : "Update"}
          </button>
        </form>
      </div>
    </>
  );
};

export default UpdateImage;
