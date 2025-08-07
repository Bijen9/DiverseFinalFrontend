"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { PostRequest, GetRequest } from "../../../../../plugins/https";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";
import CustomSunEditor from "../../../../../components/CustomSunEditor";
import showNotify from "../../../../../utils/notify";
import { useRouter } from "next/navigation";
import { Button } from "@mantine/core";

type FormData = {
  blog_title: string;
  categoryId: string;
  blog_description: string;
  blog_image: FileList;
  metaTitle: string;
  metaKeywords: string;
  metaDescription: string;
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

const CreateNewBlogs: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const [categories, setCategories] = useState<{ id: string; name: string }[]>(
    []
  );

  const {
    control,
    handleSubmit,
    watch,
    getValues,
    setValue,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      blog_title: "",

      categoryId: "",
      blog_description: "",
      blog_image: undefined as any,
      metaDescription: "",
      metaTitle: "",
      metaKeywords: "",
    },
  });

  const watched = watch("blog_image");
  const fileName = watched?.[0]?.name;

  const onSubmit = async (data: FormData) => {
    try {
      // Don't send blog_image for now
      const payload = {
        blog_title: data.blog_title,
        categoryId: data.categoryId,
        blog_description: data.blog_description,
        blog_image: data?.blog_image,
        metaTitle: data.metaTitle,
        metaKeywords: data.metaKeywords,
        metaDescription: data.metaDescription,
      };

      const response = await PostRequest("/blogs", payload);
      showNotify("success", "Blog created successfully!");
      router.back();
      reset();
    } catch (error) {
      console.error("Failed to submit blog:", error);
      showNotify("error", "Blog creation failed. Please try again.");
    }
  };

  const fetchCategories = async () => {
    try {
      const res = await GetRequest("/categories/active?page=1&limit=100");
      const filtered = res?.data?.data?.filter((item: any) => item.type === "BLOG");
      setCategories(filtered || []);
    } catch (err) {}
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  return (
    <>
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/blogs"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          Blogs
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">
          Add New Blog
        </span>
      </div>

      <h1 className="mt-10 flex justify-center text-2xl font-bold font-body">
        Adding Blogs
      </h1>

      <div className="font-body bg-gray-50 min-h-screen flex flex-col items-center justify-center py-5">
        <div className="max-w-3xl w-full bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormInput
              name="blog_title"
              label="Blog Heading"
              control={control}
              error={errors.blog_title?.message}
              placeholder="Blog Title"
            />

            {/* Category Dropdown */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Blog Category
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
                <p className="text-red-600 text-sm mt-1">
                  {errors.categoryId.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Description
              </label>
              <Controller
                name="blog_description"
                control={control}
                rules={{ required: "Description is required" }}
                render={({ field: { onChange, value } }) => (
                  <CustomSunEditor
                    value={value}
                    onChange={onChange}
                    error={errors.blog_description?.message}
                  />
                )}
              />
              {errors.blog_description?.message && (
                <p className="text-red-600 text-sm mt-1">
                  {errors.blog_description.message}
                </p>
              )}
            </div>

            {/* File Upload UI, but no required validation */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Add Image
              </label>
              <ImageUpload
                control={control}
                setValue={setValue}
                getValues={getValues}
                errors={errors}
                handleLoading={setLoading}
                value={"blog_image"}
              />
               <div className="grid grid-cols-2 px-2 text-gray-400 pt-2">
                 <span>
                  <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                  Recommended image size: 2160 x 1080px</span>
                 <span>
                   <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                  Maximum file size: 10MB</span>
                
                </div> 
            </div>

            {/* SEO Options */}
            <h1 className="mt-10 -mb-2 text-lg font-bold font-body text-back">
              SEO Options
            </h1>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
              <div>
                <FormInput
                  name="metaTitle"
                  label="Meta Title (optional)"
                  control={control}
                  error={errors.metaTitle?.message}
                  placeholder="Meta Title"
                />
              </div>
              <div>
                <FormInput
                  name="metaKeywords"
                  label="Meta Keywords (optional)"
                  control={control}
                  error={errors.metaKeywords?.message}
                  placeholder="Meta Keywords"
                />
              </div>
              <div className="md:col-span-2">
                <FormInput
                  name="metaDescription"
                  label="Meta Description (optional)"
                  control={control}
                  error={errors.metaDescription?.message}
                  placeholder="Meta Description"
                />
              </div>
            </div>

            <div className="flex md:justify-end justify-center gap-2 pt-4">
              <Button
                type="button"
                unstyled
                size="md"
                className="px-4 py-2 bg-red-600 text-white text-sm rounded-md font-medium hover:bg-red-700  shadow-lg hover:scale-105"
                onClick={() => reset()}
              >
                Reset
              </Button>
              <Button
                type="submit"
                unstyled
                loading={loading}
                size="md"
                className="px-4 py-2 bg-green-600 text-white text-sm rounded-md font-medium hover:bg-green-700 shadow-lg hover:scale-105"
              >
                Upload
              </Button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default CreateNewBlogs;
