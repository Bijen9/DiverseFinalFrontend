"use client";

import React, { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  Box,
  Button,
  Group,
  Select,
  TextInput,
    Image,
  Title,
} from "@mantine/core";
import { ChevronRight } from "lucide-react";
import { GetRequest, PatchRequest } from "../../../../../plugins/https";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";
import showNotify from "../../../../../utils/notify";
import CustomSunEditor from "../../../../../components/CustomSunEditor";

type FormValues = {
  type: "UPDATES" | "ANNOUNCEMENT";
  title: string;
  description: string;
  image: string
};


const UpdateAnnouncementForm = () => {
  const router = useRouter();
  const { update } = useParams();
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      type: "UPDATES",
      title: "",
      description: "",
      image: "",
    },
  });

  // Fetch existing announcement
  useEffect(() => {
    if (!update) return;

    const fetchDetails = async () => {
      try {
        const res = await GetRequest(`/announcements/one/${update}`);
        const data = res.data;
        setImageUrl(data.image);


        setValue("type", data.type ?? "UPDATES");
        setValue("title", data.title ?? "");
        setValue("description", data.description ?? "");
     setValue("image", data?.image);
      
        // if (data.image) {
        //   setValue("image", [
        //     {
        //       name: "existing-image.jpg",
        //       preview: data.image,
        //       url: data.image,
        //     },
        //   ]);
        // }

       
      } catch (err) {
        console.error("Failed to fetch announcement", err);
        showNotify("error", "Failed to load announcement");
      }
    };

    fetchDetails();
  }, [update, setValue]);

  // Submit handler
  const onSubmit = async (formData: FormValues) => {
    setLoading(true);
    try {


      const payload = {
        type: formData.type,
        title: formData.title,
        description: formData.description,
        image: formData.image, // send preview URL (base64 or external URL)
      };

      await PatchRequest(`/announcements/${update}`, payload);
      showNotify("success", "Announcement updated successfully!");
      router.back();
    } catch (err) {
      console.error("Update failed", err);
      showNotify("error", "Failed to update announcement.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Breadcrumb */}
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/updates"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          Update or Announcement
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">
          Edit Update
        </span>
      </div>

      <h1 className="mt-10 flex justify-center text-2xl font-bold font-body">
        Editing update or announcement
      </h1>

      <Box className="p-6 bg-white shadow-md rounded-md font-body max-w-6xl mx-auto mt-6">
        <h1 className="mb-6 font-body text-xl font-bold">
          Edit Entry
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Type */}
          <Controller
            name="type"
            control={control}
            render={({ field }) => (
              <Select
                label="Type"
                data={[
                  { value: "UPDATES", label: "Updates" },
                  { value: "ANNOUNCEMENT", label: "Announcement" },
                ]}
                {...field}
              />
            )}
          />

          {/* Title */}
          <Controller
            name="title"
            control={control}
            rules={{ required: "Title is required" }}
            render={({ field }) => (
              <TextInput
                label="Title*"
                placeholder="Enter title"
                error={errors.title?.message}
                {...field}
              />
            )}
          />

          {/* Description */}
          <Controller
            name="description"
            control={control}
            rules={{ required: "Description is required" }}
            render={({ field: { onChange, value } }) => (
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Description*
                </label>
                <CustomSunEditor
                  value={value}
                  onChange={onChange}
                  error={errors.description?.message}
                />
                {errors.description?.message && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>
            )}
          />

          {/* Image Upload */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Add Image*
            </label>
            <ImageUpload
              control={control}
              setValue={setValue}
              getValues={getValues}
              errors={errors}
              handleLoading={setLoading}
              value="image"
            />
          </div>


          <Group justify="start">
            <Button type="submit" color="green" loading={loading}>
              Update
            </Button>
          </Group>
        </form>
      </Box>
    </>
  );
};

export default UpdateAnnouncementForm;
