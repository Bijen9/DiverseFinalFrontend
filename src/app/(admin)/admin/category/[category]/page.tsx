"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { GetRequest, PatchRequest } from "../../../../../plugins/https";
import { CategoryDTO } from "../../../../../utils/categoryDTO";
import showNotify from "../../../../../utils/notify";
import { useRouter, useParams } from "next/navigation";

type CategoryFormData = {
  category: string;
  type: "EVENT" | "BLOG" | "GALLERY";
};

const FormInput = ({
  label,
  name,
  control,
  error,
  placeholder,
}: {
  label: string;
  name: keyof CategoryFormData;
  control: any;
  error?: string;
  placeholder?: string;
}) => (
  <div className="mb-4">
    <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-1">
      {label}
    </label>
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <input
          id={name}
          {...field}
          value={field.value ?? ""}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      )}
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);

const EditCategory: React.FC = () => {
  const router = useRouter();
  const params = useParams();
  const categoryId = Array.isArray(params?.category) ? params.category[0] : params?.category;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>({
    defaultValues: {
      category: "",
      type: "EVENT",
    },
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchCategory() {
      if (!categoryId) {
        showNotify("error", "Invalid category ID.");
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const response = await GetRequest(`/categories/one/${categoryId}`);
        const data = response?.data;

        if (data && typeof data === "object") {
          reset({
            // Adjust if API returns name instead of category:
            category: data.category ?? data.name ?? "",
            type:
              data.type === "EVENT" || data.type === "BLOG" || data.type === "GALLERY"
                ? data.type
                : "EVENT",
          });
        } else {
          throw new Error("Invalid response format");
        }
      } catch (error) {
        console.error("Error fetching category:", error);
        showNotify("error", "Failed to fetch category data.");
      } finally {
        setLoading(false);
      }
    }

    fetchCategory();
  }, [categoryId, reset]);

  const onSubmit = async (data: CategoryFormData) => {
    try {
      const formattedData = CategoryDTO.send(data);
      await PatchRequest(`/categories/${categoryId}`, formattedData);
      showNotify("success", "Category edited successfully!");
      router.back();
    } catch (error) {
      console.error("Failed to update category:", error);
      showNotify("error", "Failed to edit category.");
    }
  };

  if (loading) {
    return <p>Loading category data...</p>;
  }

  return (
    <>
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link href="/admin/category" className="flex items-center hover:text-gray-800 font-semibold">
          Categories
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">Edit Category</span>
      </div>

      <h1 className="mt-10 flex text-2xl font-bold font-body">Editing Category</h1>

      <div className="font-sans bg-gray-50 flex flex-col py-5">
        <div className="w-full bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-2/5">
            <FormInput
              name="category"
              label="Category"
              control={control}
              error={errors.category?.message}
              placeholder="Enter category name"
            />

            <Controller
              name="type"
              control={control}
              render={({ field }) => (
                <div className="mb-4">
                  <label htmlFor="type" className="block text-sm font-semibold text-gray-700 mb-1">
                    Type
                  </label>
                  <select
                    {...field}
                    id="type"
                    value={field.value ?? "EVENT"}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="EVENT">Event</option>
                    <option value="GALLERY">Gallery</option>
                  </select>
                  {errors.type && (
                    <p className="text-red-600 text-sm mt-1">{errors.type.message}</p>
                  )}
                </div>
              )}
            />

            <div className="flex justify-end gap-3 pt-4">
              <button
                type="button"
                onClick={() => reset()}
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-lg shadow-lg hover:scale-105"
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105"
              >
                Edit
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditCategory;
