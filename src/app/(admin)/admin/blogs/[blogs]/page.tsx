"use client";

import { PatchRequest, GetRequest } from "../../../../../plugins/https";
import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useRouter,useParams } from "next/navigation";
import showNotify from "../../../../../utils/notify";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";
import CustomSunEditor from "../../../../../components/CustomSunEditor";

type ImagePreview = {
  name: string;
  preview: string;
  url: string;
};

type FormData = {
  blog_title: string;
  categoryId: string;
  blog_description: string;
  blog_image: ImagePreview[];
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

const EditBlog: React.FC = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [blogId, setBlogId] = useState<string | null>(null);
const params=useParams();
const { blogs:slug } = params;
   
  const {
    control,
    handleSubmit,
    setValue,
    watch,
    reset,
    getValues,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      blog_title: "",
      categoryId: "",
      blog_description: "",
      blog_image: [],
      metaTitle: "",
      metaKeywords: "",
      metaDescription: "",
    },
  });

  const fetchCategories = async () => {
    try {
      const res = await GetRequest("/categories/active?page=1&limit=100");
      const filtered = res?.data?.data?.filter((item: any) => item.type === "BLOG");
      setCategories(filtered || []);
    } catch (err) {
      console.error("Failed to fetch categories:", err);
    }
  };

  const fetchBlogDetails = async () => {
    try {
      const response = await GetRequest(`/blogs/one/${slug}`);
      const data = response.data;

      setBlogId(data.id); // Set blog ID for PATCH
      setValue("blog_title", data.blog_title ?? "");
      setValue("categoryId", data.category?.id ?? "");
      setValue("blog_description", data.blog_description ?? "");
      setValue("metaTitle", data.metaTitle ?? "");
      setValue("metaKeywords", data.metaKeywords ?? "");
      setValue("metaDescription", data.metaDescription ?? "");
        setValue("blog_image", data?.blog_image);

     
    } catch (error) {
      console.error("Failed to fetch blog details:", error);
      showNotify("error", "Failed to load blog data.");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    fetchBlogDetails();
  }, [slug]);

  const onSubmit = async (formData: FormData) => {
    if (!blogId) {
      showNotify("error", "No blog selected to update");
      return;
    }

    const payload = {
      blog_title: formData.blog_title,
      categoryId: formData.categoryId,
      blog_description: formData.blog_description,
      metaTitle: formData.metaTitle,
      metaKeywords: formData.metaKeywords,
      metaDescription: formData.metaDescription,
      // blog_image is NOT included in PATCH payload here
      blog_image: formData.blog_image,
    };

    try {
      await PatchRequest(`/blogs/${blogId}`, payload);
      showNotify("success", "Blog updated successfully!");
      // router.back();
    } catch (error) {
      console.error("Failed to update blog", error);
      showNotify("error", "Error updating blog");
    }
  };

  const watched = watch("blog_image");

  return (
    <>
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link href="/admin/blogs" className="flex items-center hover:text-gray-800 font-semibold">
          Blogs
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold ">Edit Blog</span>
      </div>

      <h1 className="mt-10 flex justify-center text-2xl font-bold font-body">Edit Blog</h1>

      <div className="font-sans bg-gray-50 min-h-screen flex flex-col items-center justify-center py-5">
        <div className="max-w-3xl w-full bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <FormInput
              name="blog_title"
              label="Blog Heading"
              control={control}
              error={errors.blog_title?.message}
              placeholder="Blog Title"
            />

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Blog Category
              </label>
              <Controller
                name="categoryId"
                control={control}
                rules={{
                  required: "Category is required",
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

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">
                Description
              </label>
              <Controller
                name="blog_description"
                control={control}
                rules={{ required: "Description is required" }}
                render={({ field: { onChange, value } }) => (
                  <CustomSunEditor value={value} onChange={onChange} error={errors.blog_description?.message} />
                )}
              />
              {errors.blog_description?.message && (
                <p className="text-red-600 text-sm mt-1">{errors.blog_description.message}</p>
              )}
            </div>

            {/* Image Upload (only UI, not submitted here) */}
            <div className="mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-1">Add Image</label>
              <ImageUpload
                control={control}
                setValue={setValue}
                getValues={getValues}
                errors={errors}
                handleLoading={setLoading}
                value={"blog_image"}
              />
            </div>

            <h1 className="mt-10 -mb-2 font-bold text-black font-body text-xl">SEO Options</h1>
            <div className="grid md:grid-cols-2 grid-cols-1 gap-4">
              <Controller
                name="metaTitle"
                control={control}
                render={({ field }) => (
                  <FormInput
                    label="Meta Title (optional)"
                    {...field}
                    control={control}
                    error={errors.metaTitle?.message}
                    placeholder="Meta Title"
                  />
                )}
              />
              <Controller
                name="metaKeywords"
                control={control}
                render={({ field }) => (
                  <FormInput
                    label="Meta Keywords (optional)"
                    {...field}
                    control={control}
                    error={errors.metaKeywords?.message}
                    placeholder="Meta Keywords"
                  />
                )}
              />
              <Controller
                name="metaDescription"
                control={control}
                render={({ field }) => (
                  <FormInput
                    label="Meta Description (optional)"
                    {...field}
                    control={control}
                    error={errors.metaDescription?.message}
                    placeholder="Meta Description"
                  />
                )}
              />
            </div>

            <div className="flex md:justify-end justify-center gap-2 pt-4">
              <button
                type="button"
                className="px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 text-white font-bold rounded-lg shadow-lg hover:scale-105"
                onClick={() => reset()}
              >
                Reset
              </button>
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105"
              >
                Update Blog
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditBlog;
