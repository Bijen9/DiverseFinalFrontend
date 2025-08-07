"use client";

import { Calendar, Clock, MapPin } from "lucide-react";
import React, { useEffect, useState } from "react";
import { Controller } from "react-hook-form";
import { Button, Select } from "@mantine/core";
import Image from "next/image";
import bartika from "@/components/assets/bartikarai.svg";
import { APIGetAllCategory } from "../../../api/category";

const FormInput = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  watch,
  type = "text",
  placeholder,
}: any) => (
  <div className="mb-4">
    <label
      htmlFor={name}
      className="block text-sm font-normal font-body text-black mb-1"
    >
      {label}
    </label>
    <input
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      type={type}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);

const CreateReviewPublish = ({
  errors,
  getValues,
  control,
  next,
  watch,
  handleSubmit,
  onSubmit,
  setValue,
  back,
  loading,
   eventData = {},
}: any) => {
  const [categories, setCategories] = useState([]);
  // const onSubmit = (data: any) => {
  // };
const imageUrl= watch("image")
const title= watch("event_title")
const venue= watch("venue_name")
const date= watch("start_date")
const time = watch("start_time")
const price = watch("price")
  
  const getCategories =async () => {
    try{  

      const response =await APIGetAllCategory()
      setCategories(response?.data?.data?.filter((item:any) => (
         
        item.type === "EVENT"
        
      )))
    } catch(error) {
      console.error("Failed to get category:", error);
      alert("Failed to get category.");
    }
  };
 
    useEffect(() => {
    if (eventData?.highlights) {
      setValue("highlights", eventData.highlights);
    }
  }, [eventData, setValue]);
  useEffect(() => {
    getCategories();
  }, []);

  return (
    <>
      <div className="font-sans bg-gray-50 min-h-screen flex justify-around py-10">
        <div className="flex flex-col space-y-2">
          <div className="sm:max-w-4xl w-[830px] bg-white p-8 rounded-xl shadow-lg border border-gray-200">
            <h1 className="text-2xl font-bold font-body mb-6 ">
              Review and Publish
            </h1>
            <h1 className="text-md font-bold font-body">SEO Options</h1>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="mt-6">
                <Controller
                  name="meta_title"
                  control={control}
                  render={({ field }) => (
                    <>
                      <FormInput
                        label="Meta Title(optional)"
                        {...field}
                        control={control}
                        placeholder="Meta Title"
                      />
                    </>
                  )}
                />
              </div>
              <div className="mt-6">
                <Controller
                  name="meta_keywords"
                  control={control}
                  render={({ field }) => (
                    <>
                      <FormInput
                        label="Meta Keyword(optional)"
                        {...field}
                        control={control}
                        placeholder="Meta Keywords"
                      />
                    </>
                  )}
                />
              </div>
              <div className="mt-6">
                <Controller
                  name="meta_description"
                  control={control}
                  render={({ field }) => (
                    <>
                      <FormInput
                        label="Meta Descriptions(optional)"
                        {...field}
                        control={control}
                        placeholder="Meta Descriptions"
                      />
                    </>
                  )}
                />
              </div>
              <div className="mt-6 ">
                <h1 className="font-bold font-body text-lg mb-2">
                  Event Summary
                </h1>
                <Controller
                  name="event_category"
                  control={control}
                  render={({ field }: any) => (
                    <Select
                      {...field}
                      label="Event Category*"
                      placeholder="Pick value"
                      className="font-body"
                      data={categories?.map((item: any) => ({
                        label: item.name,
                        value: item.id,
                      }))}
                    />
                  )}
                ></Controller>
              </div>
              <div className="mt-6">
                <h1 className="font-bold font-body mb-2 text-lg">
                  Highlights(Tags)
                </h1>
                <Controller
                  name="highlights"
                  control={control}
                  render={({ field }: any) => (
                    <Select
                      {...field}
                      label="Your favorite libraries"
                      placeholder="Pick value"
                      data={[
                        "Musical Event",
                        "Travel",
                        "Sport Event",
                        "Cultural Show",
                      ]}
                      className="font-body"
                    />
                  )}
                ></Controller>
              </div>
            <div className="mt-2"> 
              <Image src={imageUrl} alt="ticketimage" height={1024} width={1024}/>
              {/* <div className="mt-5">
            <h1 className="font-semibold text-lg">Bartika Eam Rai 2025 Tour</h1>
           </div> */}

              <div className="p-4 flex font-body flex-col flex-1">
                <h3 className="text-lg font-semibold text-black font-body mb-2">
                  {title}
                </h3>
                <div className="text-sm text-gray-600 space-y-1 mb-4">
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-emerald-600" />
                    <span>{venue}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar size={16} className="text-emerald-600" />
                    <span>{new Date(date).toDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-emerald-600" />
                    <span>{time} onwards</span>
                  </div>
                </div>
                {price &&      <div className="mt-auto flex items-center">
                  <span className="rounded-3xl border  bg-green-600 text-white px-3 mr-1">
                    Upcoming Event
                  </span>
                  from
                  <span className="text-lg font-bold text-gray-800">£ {price}</span>
                  /per person
         
                </div> }
           
              </div>
              <div className="flex flex-row justify-end space-x-4">
                <button
                  className="px-4 py-2 border border-black text-sm rounded-md font-medium hover:bg-gray-100"
                  onClick={back}
                >
                  Previous
                </button>
                <Button
                  color="green"
                  variant="filled"
                  type="submit"
                  loading={loading}
                >
                  Publish
                </Button>
              </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateReviewPublish;
