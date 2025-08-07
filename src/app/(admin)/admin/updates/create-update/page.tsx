"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ChevronRight, Upload } from "lucide-react";
import {
  Button,
  Select,
  Textarea,
  TextInput,
  Title,
  Group,
  Box,
  FileButton,
  Image,
} from "@mantine/core";
import { useForm, Controller } from "react-hook-form";
import { PostRequest } from "../../../../../plugins/https";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";
import { useRouter } from "next/navigation";
import showNotify from "../../../../../utils/notify";
import CustomSunEditor from "../../../../../components/CustomSunEditor";


type FormValues = {
  type: "UPDATE" | "ANNOUNCEMENT";
  title: string;
  description: string;
  image?: any;
};

const AddUpdateForm = () => {
  const {
  control,
  handleSubmit,
  setValue,
  getValues,
  formState: { errors },
} = useForm<FormValues>({
  defaultValues: {
    type: "UPDATE",
    title: "",
    description: "",
    image: "", 
  },
});
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
const router = useRouter();
  const fileToBase64 = (file: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
    });

  const onSubmit = async (data: FormValues) => {
    setLoading(true);
    try {
      let payload: any = {
        type: data.type, 
        title: data.title,
        description: data.description,
        image:data?.image
      };

      // if (data.image) {
      //   const base64Image = await fileToBase64(data.image);
      //  payload.image = base64Image.split(",")[1];
      // }

      await PostRequest("/announcements", payload);

      showNotify("success", "Announcement/Update uploaded successfully!");
    router.back();
    } catch (error: any) {
 showNotify("error", "Failed to upload. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/updates"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          Update or Announcement
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">Add Update</span>
      </div>

      <h1 className="mt-10 flex justify-center text-3xl font-bold font-body">
        Adding update or announcement 
      </h1>

      <Box className="p-6 bg-white shadow-md rounded-md max-w-6xl mx-auto mt-6">
        <div className="mb-6 text-xl font-body font-bold text-black">
          Add New Entry
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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
                value={field.value}
              />
            )}
          />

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
        value={"image"}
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

          <Group justify="start">
            <Button type="submit" color="green" loading={loading}>
              Upload
            </Button>
          </Group>
        </form>
      </Box>
    </>
  );
};

export default AddUpdateForm;
