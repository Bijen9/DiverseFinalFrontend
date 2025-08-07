"use client";

import React from "react";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PostRequest } from "../../../../../plugins/https";
import { CategoryDTO } from "../../../../../utils/categoryDTO";
import showNotify from "../../../../../utils/notify";
import { useRouter } from "next/navigation";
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
    <label
      htmlFor={name}
      className="block text-sm font-semibold text-gray-700 mb-1"
    >
      {label}
    </label>
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <input
          id={name}
          {...field}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      )}
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);

const AddCategory: React.FC = () => {
  const router = useRouter();
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoryFormData>({
    defaultValues: {
      category: "",
      type: "" as any,
    },
  });

  const onSubmit = async (data: CategoryFormData) => {
    try {
      const formattedData = CategoryDTO.send(data);
      const response = await PostRequest("/categories", formattedData);
       router.back(); 
          showNotify("success", "Category added successfully!");
      reset();
    } catch (error) {
      console.error("Failed to submit category:", error);
      showNotify("error", "Failed to add category.");
    }
  };

  return (
    <>
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/category"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          Categories
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">
          Add Category
        </span>
      </div>

      <h1 className="mt-10 flex text-2xl font-bold font-body">Adding Category</h1>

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
                <select
                  {...field}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Type</option>
                  <option value="EVENT">Event</option>
                  {/* <option value="BLOG">Blog</option> */}
                  <option value="GALLERY">Gallery</option>
                </select>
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
                Add
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default AddCategory;
