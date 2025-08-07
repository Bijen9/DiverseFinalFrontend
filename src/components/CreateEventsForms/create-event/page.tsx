"use client";

import React, { useEffect, useRef, useState } from "react";
import { Controller } from "react-hook-form";
import { format } from "date-fns";
import { useRouter } from "next/navigation";
import ImageUpload from "../../../components/image-upload/ImageUpload";
import { DatePickerInput } from "@mantine/dates";
import CustomSunEditor from "../../../components/CustomSunEditor";
import { Control, UseFormTrigger, UseFormGetValues, UseFormWatch, FieldErrors, UseFormSetValue, UseFormHandleSubmit } from "react-hook-form";


declare global {
  interface Window {
    SUNEDITOR: any;
  }
}

interface CreateEventFormProps {
  errors: FieldErrors<FormData>;
  getValues: UseFormGetValues<FormData>;
  control: Control<FormData>;
  trigger: UseFormTrigger<FormData>;
  watch: UseFormWatch<FormData>;
  handleSubmit: UseFormHandleSubmit<FormData>;
  setValue: UseFormSetValue<FormData>;
  next: () => void;
  back?: () => void;
}

type FormData = {
  event_title: string;
  event_summary: string;
  overview: string;
  what_to_expect: string;
  whats_included: string;
  what_to_bring: string;
  image: string;
  event_type: "Single Day Event" | "Multi Day Event";
  start_date: Date;
  end_date: Date;
  start_time: string;
  end_time: string;
  venue_name: string;
  map_url: string;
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
      className="block text-sm font-semibold text-black mb-1"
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

const CreateEventForm: React.FC<CreateEventFormProps> = ({
  errors,
  getValues,
  control,
  next,
  trigger,
  watch,
  handleSubmit,
  setValue,
}) => {
  const editorRefs = {
    event_summary: useRef<HTMLTextAreaElement>(null),
    overview: useRef<HTMLTextAreaElement>(null),
    what_to_expect: useRef<HTMLTextAreaElement>(null),
    whats_included: useRef<HTMLTextAreaElement>(null),
    what_to_bring: useRef<HTMLTextAreaElement>(null),
  };

  const editorInstances = useRef<Record<string, any>>({});
  const [loaded, setLoaded] = useState(false);
  const [shouldValidateEndTime, setShouldValidateEndTime] = useState(false);


  useEffect(() => {
    const loadScript = (src: string, id: string, cb?: () => void) => {
      if (document.getElementById(id)) return cb?.();
      const s = document.createElement("script");
      s.src = src;
      s.id = id;
      s.async = true;
      s.onload = () => cb?.();
      document.head.appendChild(s);
    };
    const loadCss = (href: string, id: string) => {
      if (document.getElementById(id)) return;
      const l = document.createElement("link");
      l.href = href;
      l.rel = "stylesheet";
      l.id = id;
      document.head.appendChild(l);
    };
    loadCss(
      "https://cdn.jsdelivr.net/npm/suneditor@2.44.3/dist/css/suneditor.min.css",
      "suneditor-css"
    );
    loadScript(
      "https://cdn.jsdelivr.net/npm/suneditor@2.44.3/dist/suneditor.min.js",
      "suneditor-js",
      () => {
        if (window.SUNEDITOR) setLoaded(true);
      }
    );
    return () => {
      Object.values(editorInstances.current).forEach((inst) => inst?.destroy());
      document.getElementById("suneditor-css")?.remove();
      document.getElementById("suneditor-js")?.remove();
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    Object.entries(editorRefs).forEach(([key, ref]) => {
      if (ref.current && !editorInstances.current[key]) {
        const inst = window.SUNEDITOR.create(ref.current, {
          height: 200,
          buttonList: [
            ["undo", "redo"],
            ["bold", "underline", "italic", "strike"],
            ["fontColor", "hiliteColor"],
            ["list", "align", "fontSize"],
            ["link"],
          ],
        });
        inst.setContents(getValues(key as keyof FormData));
        inst.onChanged = (c: string) => setValue(key as keyof FormData, c);
        editorInstances.current[key] = inst;
      }
    });
  }, [loaded, setValue, getValues]);
 useEffect(() => {
  if (shouldValidateEndTime) {
    trigger("end_time");
  }
}, [
  watch("start_time"),
  watch("start_date"),
  watch("end_time"),
  watch("end_date"),
  watch("event_type"),
]);
useEffect(() => {
  const subscription = watch(() => {
    setShouldValidateEndTime(true);
  });
  return () => subscription.unsubscribe();
}, [watch]);
  const watched = watch("image");
  // const fileName = watched?.[0]?.name;

  const router = useRouter();
  const handleTicketing = () => {
    router.push("/admin/ticketing");
  };
  const startTime = watch("start_time");
  const endTime = watch("end_time");
  const startDate = watch("start_date");

  return (
    <>
      <div className=" font-body text-black bg-gray-50 min-h-screen flex justify-around py-10">
        <div className="sm:max-w-4xl max-3xl w-full justify-between bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <div className="col-span-3">
            <form onSubmit={handleSubmit(next)} className="space-y-6">
              {/* Event Title */}
              <FormInput
                label="Event Title"
                name="event_title"
                control={control}
                error={errors.event_title?.message}
                placeholder="Event Title"
              />

              {/* Event Summary */}
              <Controller
                name="event_summary"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mb-4">
                    <label
                      htmlFor="event_summary"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      Event Summary
                    </label>
                    <CustomSunEditor
                      value={value}
                      onChange={onChange}
                      error={errors.event_summary?.message}
                    />
                    {errors.event_summary?.message && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.event_summary.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Overview */}
              <Controller
                name="overview"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mb-4">
                    <label
                      htmlFor="overview"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      Overview
                    </label>
                    <CustomSunEditor
                      value={value}
                      onChange={onChange}
                      error={errors.overview?.message}
                    />
                    {errors.overview?.message && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.overview.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* What to Expect */}
              <Controller
                name="what_to_expect"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mb-4">
                    <label
                      htmlFor="what_to_expect"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      What to Expect
                    </label>
                    <CustomSunEditor
                      value={value}
                      onChange={onChange}
                      error={errors.what_to_expect?.message}
                    />
                    {errors.what_to_expect?.message && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.what_to_expect.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* What's Included */}
              <Controller
                name="whats_included"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mb-4">
                    <label
                      htmlFor="whats_included"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      What’s Included
                    </label>
                    <CustomSunEditor
                      value={value}
                      onChange={onChange}
                      error={errors.whats_included?.message}
                    />
                    {errors.whats_included?.message && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.whats_included.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* What to Bring */}
              <Controller
                name="what_to_bring"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="mb-4">
                    <label
                      htmlFor="what_to_Bring"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      What to Bring
                    </label>
                    <CustomSunEditor
                      value={value}
                      onChange={onChange}
                      error={errors.what_to_bring?.message}
                    />
                    {errors.what_to_bring?.message && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.what_to_bring.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Image Upload */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-black mb-1">
                  Add Image
                </label>
                <ImageUpload
                  control={control}
                  setValue={setValue}
                  getValues={getValues}
                  errors={errors}
                  handleLoading={setLoaded}
                  // value={`${image}.url`}
                  value={"image"}
                />
                {errors.image && (
                  <p className="text-red-600 text-sm mt-1">
                    {errors.image.message}
                  </p>
                )}
                <div className="grid grid-cols-2 px-2 text-gray-400 pt-2">
                  <span>
                    <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                    Recommended image size: 2160 x 1080px
                  </span>
                  <span>
                    <span className="w-2 h-2 rounded-full bg-gray-400 inline-block mr-2"></span>
                    Maximum file size: 10MB
                  </span>
                </div>
              </div>

              {/* Event Type */}
              <Controller
                name="event_type"
                control={control}
                render={({ field }) => (
                  <div className="mb-4">
                    <label className="block text-sm font-semibold text-black mb-2">
                      Type of Event
                    </label>
                    <div className="flex gap-4">
                      {["Single Day Event", "Multi Day Event"].map((option) => (
                        <label
                          key={option}
                          className={`flex-1 p-3 border rounded-lg cursor-pointer transition ${
                            field.value === option
                              ? "border-blue-500 bg-blue-50 text-blue-800"
                              : "border-gray-300 text-gray-700 hover:border-blue-400"
                          }`}
                        >
                          <input
                            type="radio"
                            value={option}
                            checked={field.value === option}
                            onChange={() => field.onChange(option)}
                            className="sr-only"
                          />
                          <span className="font-medium">{option}</span>
                        </label>
                      ))}
                    </div>
                    {errors.event_type && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.event_type.message}
                      </p>
                    )}
                  </div>
                )}
              />

              {/* Date & Time */}
              <div className="mb-4">
                <label className="block text-sm font-semibold text-black mb-2">
                  Date & Time
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <Controller
  name="start_date"
  control={control}
  rules={{ required: "Start date is required" }}
  render={({ field }) => (
    <div>
      <label
        htmlFor="start_date"
        className="block text-sm font-semibold text-black mb-1"
      >
        Start Date
      </label>
      <DatePickerInput
        {...field}
        placeholder="Pick date"
        value={field.value ?? null}
        size="md"
        radius={5}
        minDate={new Date()}
      />
      {errors.start_date && (
        <p className="text-red-600 text-sm mt-1">{errors.start_date.message}</p>
      )}
    </div>
  )}
/>

                  <FormInput
                    label="Start Time"
                    name="start_time"
                    control={control}
                    error={errors.start_time?.message}
                    type="time"
                  />
                  <Controller
                    name="end_time"
                    control={control}
                    rules={{
  required: "End time is required",
  validate: (endTime) => {
  const startTime = getValues("start_time");
  const startDateRaw = getValues("start_date");
  const endDateRaw = getValues("end_date");
  const eventType = getValues("event_type");

  if (!startTime || !endTime || !startDateRaw) return true;

  const startDate = new Date(startDateRaw);
  const endDate = new Date(eventType === "Multi Day Event" ? endDateRaw : startDateRaw);

  if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return true;

  const startDateStr = startDate.toISOString().split("T")[0];
  const endDateStr = endDate.toISOString().split("T")[0];

  const startDateTime = new Date(`${startDateStr}T${startTime}`);
  const endDateTime = new Date(`${endDateStr}T${endTime}`);

  if (endDateTime <= startDateTime) {
    return "End time must be after start time";
  }

  return true;
}
,
}}
                    render={({ field }) => (
                      <div className="mb-4">
                        <label
                          htmlFor="end_time"
                          className="block text-sm font-semibold text-black mb-1"
                        >
                          End Time
                        </label>
                        <input
                          {...field}
                          type="time"
                          id="end_time"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                        />
                        {errors.end_time && (
                          <p className="text-red-600 text-sm mt-1">
                            {errors.end_time.message}
                          </p>
                        )}
                      </div>
                    )}
                  />
                </div>

                {watch("event_type") === "Multi Day Event" && (
                  <div className="mt-4">
                    <label
                      htmlFor="end_date"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      End Date
                    </label>
                    <Controller
  name="end_date"
  control={control}
  rules={{
    validate: (endDateRaw) => {
      const eventType = getValues("event_type");
      const startDateRaw = getValues("start_date");

      if (eventType !== "Multi Day Event") return true;
      if (!startDateRaw || !endDateRaw) return true;

      const startDate = new Date(startDateRaw);
      const endDate = new Date(endDateRaw);

      if (isNaN(startDate.getTime()) || isNaN(endDate.getTime())) return true;

      if (endDate < startDate) {
        return "End date must be on or after start date";
      }

      return true;
    },
  }}
  render={({ field }) => (
    <DatePickerInput
      {...field}
      placeholder="Pick date"
      value={field.value ?? null}
      size="md"
      radius={5}
      w={244}
      minDate={getValues("start_date") || new Date()}
      error={errors.end_date?.message}
    />
  )}
/>

                    {errors.end_date && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.end_date.message}
                      </p>
                    )}
                  </div>
                )}
              </div>

              <FormInput
                label="Venue Name"
                name="venue_name"
                control={control}
                error={errors.venue_name?.message}
                placeholder="Location*"
              />

              {/* Map URL */}
              <Controller
                name="map_url"
                control={control}
                render={({ field }) => (
                  <>
                    <label
                      htmlFor="map_url"
                      className="block text-sm font-semibold text-black mb-1"
                    >
                      Map
                    </label>
                    <textarea
                      {...field}
                      id="map_url"
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                  </>
                )}
              />

              <div className="flex justify-end pt-4">
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white text-sm rounded-md font-medium hover:bg-green-700"
                  // onClick={next}
                >
                  Next
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateEventForm;
