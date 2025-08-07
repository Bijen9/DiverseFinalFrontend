"use client";

import React, { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { GetRequest, PatchRequest } from "../../../../../plugins/https";
import showNotify from "../../../../../utils/notify";
import CustomSunEditor from "../../../../../components/CustomSunEditor";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

type FormData = {
  Question: string;
  Answer: string;
};

const FormInput = ({
  label,
  name,
  control,
  placeholder,
  error,
}: {
  label: string;
  name: keyof FormData;
  control: any;
  placeholder?: string;
  error?: string;
}) => (
  <div>
    <label className="block text-sm font-semibold text-gray-700 mb-1">
      {label}
    </label>
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <input
          {...field}
          placeholder={placeholder}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
        />
      )}
    />
    {error && <p className="text-red-600 mt-1 text-sm">{error}</p>}
  </div>
);

const EditFaqs = ({params}:any) => {
  const router = useRouter();
  const { faqId } = params
  

  const [loading, setLoading] = useState(true);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      Question: "",
      Answer: "",
    },
  });

  const fetchOneFaq = async () => {
      try {
        setLoading(true);
        const response = await GetRequest(`/faqs/one/${faqId}`);
        const data = response.data;

      } catch (error) {
        console.error("Failed to fetch FAQ:", error);
        showNotify("error", "Failed to load FAQ data.");
      } finally {
        setLoading(false);
      }
    };
  useEffect(() => {
    if (faqId) 
    {

      fetchOneFaq();
    }
  }, [ ]);
    


  const onSubmit = async (data: FormData) => {
    try {
      setLoading(true);
      await PatchRequest(`/faqs/${faqId}`, {
        question: data.Question,
        answer: data.Answer,
      });
      showNotify("success", "FAQ updated successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting FAQ:", error);
      showNotify("error", error?.toString() || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading FAQ...</p>;

  return (
    <>
     <div className="flex items-center text-xs sm:text-sm text-gray-600">
        <Link
          href="/admin/faqs"
          className="flex items-center hover:text-gray-800 font-semibold"
        >
          FAQs
        </Link>
        <ChevronRight size={20} className="mx-1" />
        <span className="text-gray-800 truncate font-semibold">
          Edit FAQ
        </span>
      </div>

      <h1 className="text-2xl font-bold font-body mb-6 mt-5">Edit FAQ</h1>

      <div className="bg-gray-50 flex flex-col py-5">
        <div className="w-full bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 w-2/5">
            <FormInput
              name="Question"
              label="Question"
              control={control}
              placeholder="Enter the question"
              error={errors.Question?.message}
            />
<div className="mb-4">
  <label className="block text-sm font-semibold text-gray-700 mb-1">
    Answer
  </label>
  <Controller
    name="Answer"
    control={control}
    rules={{ required: "Answer is required" }}
    render={({ field: { onChange, value } }) => (
      <CustomSunEditor
        value={value}
        onChange={onChange}
        error={errors.Answer?.message}
      />
    )}
  />
  {errors.Answer && (
    <p className="text-red-600 text-sm mt-1">
      {errors.Answer.message}
    </p>
  )}
</div>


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
                disabled={loading}
              >
                {loading ? "Updating..." : "Update FAQ"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditFaqs;
