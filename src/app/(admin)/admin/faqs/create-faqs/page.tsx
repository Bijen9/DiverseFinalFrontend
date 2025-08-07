"use client";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Controller, useForm } from "react-hook-form";
import { PostRequest } from "../../../../../plugins/https"; 
import showNotify from "../../../../../utils/notify";
import CustomSunEditor from "../../../../../components/CustomSunEditor";

type FormData = {
  Question: string;
  Answer: string;
};

const AddFaqs = () => {
  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      Question: "",
      Answer: "",
    },
  });



  const onSubmit = async (data: FormData) => {
    try {
      const payload = {
        question: data.Question,
        answer: data.Answer,
      };

      const response = await PostRequest("/faqs", payload);

      showNotify("success", "FAQ submitted successfully!");
      router.back();
    } catch (error: any) {
      console.error("Error submitting FAQ:", error);
      showNotify("error", "Failed to submit FAQ. Please try again.");
    }
  };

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
        <span className="text-gray-800 truncate font-semibold">Add FAQs</span>
      </div>

      <div className="font-semibold mt-10 mb-5">Adding New FAQs</div>

      <div className="border-2 border-solid border-gray-200 rounded-md">
        <form onSubmit={handleSubmit(onSubmit)} className="p-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              {/* Question Field */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-gray-700 mb-1">
                  Question
                </label>
                <Controller
                  name="Question"
                  control={control}
                  rules={{ required: "Question is required" }}
                  render={({ field }) => (
                    <input
                      {...field}
                      placeholder="Write question here"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  )}
                />
                {errors.Question && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.Question.message}
                  </p>
                )}
              </div>

              {/* Answer Field */}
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


              {/* Submit Button */}
              <button
                type="submit"
                className="mt-2 px-4 py-2 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 transition-transform focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                  Upload
              </button>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default AddFaqs;
