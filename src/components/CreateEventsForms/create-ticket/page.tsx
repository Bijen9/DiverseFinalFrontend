"use client";

import { useEffect, useState } from "react";
import { Controller, useFieldArray, useForm } from "react-hook-form";
import { DatePickerInput } from "@mantine/dates";

const FormInput = ({
  label,
  name,
  value,
  onChange,
  onBlur,
  min,
  error,
  type = "text",
  placeholder,
}: any) => (
  <div className="mb-4">
    {label && (
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-black mb-1"
      >
        {label}
      </label>
    )}
    <input
      id={name}
      name={name}
      value={value}
      onChange={onChange}
      onBlur={onBlur}
      type={type}
      min={min}
      placeholder={placeholder}
      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
    />
    {error && <p className="text-red-600 text-sm mt-1">{error}</p>}
  </div>
);

const CreateTicket = ({
  errors,
  getValues,
  control,
  next,
  watch,
  back,
  trigger,
  handleSubmit,
  setValue,
}: any) => {
  const selectedType: any = "paid";
  const [showForm, setShowForm] = useState(false);

  const { fields, append, remove } = useFieldArray({
    control,
    name: "tickets",
  });

  // Local form for new ticket
  const {
    control: localControl,
    handleSubmit: localHandleSubmit,
    watch: localWatch,
    formState: { errors: localErrors },
    setValue: localSetValue,
    reset,
  } = useForm({
    defaultValues: {
      ticket_heading: "",
      total_quantity: "",
      price: "",
      price_for_child: "",
      sales_start: null,
      sales_end: null,
      start_time: "",
      end_time: "",
    },
  });

  useEffect(() => {
    // Update the 'type' field for all existing tickets when selectedType changes
    fields.forEach((_, index) => {
      setValue(`tickets.${index}.type`, selectedType);
    });
  }, [selectedType, setValue, fields]);

  useEffect(() => {
    // Revalidate end_time whenever start_time changes
    trigger("endTime");
  }, [watch("startTime")]);

  const setEndDateEmpty = () => {
    const salesStart = localWatch("sales_start");
    const salesEnd = localWatch("sales_end");
    if (salesStart && salesEnd && new Date(salesEnd) < new Date(salesStart)) {
      localSetValue("sales_end", null); // Reset sales_end if invalid
    }
  };

  const onHandleAppend = (data: any) => {
    append({
      ticket_heading: data.ticket_heading,
      type: selectedType,
      total_quantity: data.total_quantity,
      price: data.price,
      price_for_child: data.price_for_child,
      sales_start: data.sales_start,
      sales_end: data.sales_end,
      start_time: data.start_time,
      end_time: data.end_time,
    });
    setShowForm(false);
    reset(); // Reset form after submission
  };

  // Helper function to check if a ticket has all required fields filled
  const isTicketValid = (item: any) => {
    const stringFields = [item.ticket_heading];
    const isStringFieldsValid = stringFields.every(
      (field) => field && field.trim() !== ""
    );

    const numericFields = [item.total_quantity];
    if (item.type === "paid") {
      numericFields.push(item.price);
      if (item.price_for_child) {
        numericFields.push(item.price_for_child);
      }
    }
    const isNumericFieldsValid = numericFields.every(
      (field) =>
        field !== undefined && field !== null && field !== "" && !isNaN(field)
    );

    return isStringFieldsValid && isNumericFieldsValid;
  };

  return (
    <>
      <div className="font-sans bg-gray-50 min-h-screen flex justify-around py-10">
        <div className="sm:max-w-4xl w-full font-body bg-white p-8 rounded-xl shadow-lg border border-gray-200">
          <h1 className="text-2xl font-bold font-body mb-4">Create Tickets</h1>

          {/* <Controller
            name="type"
            control={control}
            rules={{ required: "Please select a ticket type" }}
            render={({ field }: any) => (
              <div className="flex justify-between gap-6">
                <label
                  className={`flex-1 cursor-pointer border rounded-md px-5 py-5 flex gap-3 items-center ${
                    field.value === "paid"
                      ? "border-blue-500"
                      : "border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    value="paid"
                    checked={field.value === "paid"}
                    onChange={field.onChange}
                    className="mt-1"
                  />
                  <div>
                    <span className="font-semibold text-sm">Paid</span>
                    <p className="text-sm text-gray-600">
                      Create a ticket that people have to pay for
                    </p>
                  </div>
                </label>

                <label
                  className={`flex-1 cursor-pointer border rounded-md px-5 py-4 flex gap-3 items-center ${
                    field.value === "free"
                      ? "border-blue-500"
                      : "border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    value="free"
                    checked={field.value === "free"}
                    onChange={field.onChange}
                    className="mt-1"
                  />
                  <div>
                    <span className="font-semibold text-sm">Free</span>
                    <p className="text-sm text-gray-600">
                      Create a ticket that doesn’t require payment
                    </p>
                  </div>
                </label>
              </div>
            )}
          /> */}
          {/* {errors.type && (
            <p className="text-red-600 text-sm mt-1">{errors.type.message}</p>
          )} */}

          {fields.length > 0 && fields.some(isTicketValid) ? (
            fields.map((item: any, index: number) =>
              isTicketValid(item) ? (
                <section key={item.id}>
                  <div className="flex-1 mt-6 bg-gray-50 border border-gray-300 rounded-md px-5 py-5 relative">
                    <div className="grid grid-cols-2 relative">
                      <h1 className="font-semibold font-body text-black text-2xl">
                        {item.ticket_heading || "No heading"}
                      </h1>

                      <button
                        type="button"
                        onClick={() => remove(index)}
                        className="absolute -top-4 right-0 text-red-600 font-bold text-2xl hover:text-red-800"
                        title="Remove Ticket"
                      >
                        ×
                      </button>

                      <div className="grid grid-cols-3 gap-4 mt-6">
                        <span className="flex flex-col">
                          No of Ticket
                          <span className="text-xl font-semibold">
                            {item.total_quantity}
                          </span>
                        </span>
                        <span className="flex flex-col">
                          Ticket Price
                          <span className="text-xl font-semibold">
                            {item.price}
                          </span>
                        </span>
                        <span className="flex flex-col">
                          Ticket Child Price
                          <span className="text-xl font-semibold">
                            {item.price_for_child || "N/A"}
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>
                </section>
              ) : null
            )
          ) : (
            <div className="text-gray-600 italic mt-4">
              Select a ticket type and add a ticket to continue.
            </div>
          )}

          {/* Form for adding new tickets */}
          {showForm && (selectedType === "paid" || selectedType === "free") && (
            <form
              onSubmit={localHandleSubmit(onHandleAppend)}
              className="space-y-6 mt-6"
            >
              <div className="relative border rounded-md p-4 mt-6">
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="absolute -top-4 right-0 text-red-600 font-bold text-2xl hover:text-red-800"
                  title="Close Form"
                >
                  ×
                </button>

                <Controller
                  name="ticket_heading"
                  control={localControl}
                  rules={{ required: "Ticket heading is required" }}
                  render={({ field }: any) => (
                    <FormInput
                      {...field}
                      label=""
                      name="ticket_heading"
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={localErrors?.ticket_heading?.message}
                      placeholder="Ticket Heading*"
                    />
                  )}
                />

                <Controller
                  name="total_quantity"
                  control={localControl}
                  rules={{
                    required: "Total quantity is required",
                    validate: (value: any) =>
                      !isNaN(value) && Number(value) > 0
                        ? true
                        : "Total quantity must be a positive number",
                  }}
                  render={({ field }: any) => (
                    <FormInput
                      name="total_quantity"
                      value={field.value}
                      type="number"
                      min={0}
                      onChange={field.onChange}
                      onBlur={field.onBlur}
                      error={localErrors?.total_quantity?.message}
                      placeholder="Available Quantity*"
                    />
                  )}
                />

                {selectedType === "paid" && (
                  <>
                    <Controller
                      name="price"
                      control={localControl}
                      rules={{
                        required: "Ticket price is required",
                        validate: (value: any) =>
                          !isNaN(value) && Number(value) >= 0
                            ? true
                            : "Ticket price must be a non-negative number",
                      }}
                      render={({ field }: any) => (
                        <FormInput
                          label=""
                          name="price"
                          type="number"
                          min={0}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={localErrors?.price?.message}
                          placeholder="Price of Ticket*"
                        />
                      )}
                    />
                    <Controller
                      name="price_for_child"
                      control={localControl}
                      rules={{
                        validate: (value: any) =>
                          value === "" ||
                          value === null ||
                          (!isNaN(value) && Number(value) >= 0)
                            ? true
                            : "Child ticket price must be a non-negative number",
                      }}
                      render={({ field }: any) => (
                        <FormInput
                          label=""
                          type="number"
                          name="price_for_child"
                          min={0}
                          value={field.value}
                          onChange={field.onChange}
                          onBlur={field.onBlur}
                          error={localErrors?.price_for_child?.message}
                          placeholder="Price for a child Ticket"
                        />
                      )}
                    />
                  </>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Controller
                    name="sales_start"
                    control={localControl}
                    rules={{
                      required: "Sales start date is required",
                      validate: (value) => {
                        const eventStart = watch("start_date");
                        if (
                          value &&
                          eventStart &&
                          new Date(value) > new Date(eventStart)
                        ) {
                          return "Sales start date must be before the event start date";
                        }
                        return true;
                      },
                    }}
                    render={({ field }: any) => {
                      const eventStart = watch("start_date");
                      let maxDate;
                      if (eventStart) {
                        const today = new Date();
                        today.setHours(0, 0, 0, 0);
                        const start = new Date(eventStart);
                        start.setHours(0, 0, 0, 0);
                        maxDate =
                          start > today
                            ? new Date(start.setDate(start.getDate() - 1))
                            : start;
                      }
                      return (
                        <div>
                          <label className="text-sm font-semibold text-black mb-1">
                            Sales Start
                            <span className="text-black ml-1">*</span>
                          </label>
                          <DatePickerInput
                            onChange={setEndDateEmpty}
                            {...field}
                            placeholder="Pick date"
                            value={field.value ?? null}
                            size="md"
                            radius={5}
                            minDate={new Date(new Date().setHours(0, 0, 0, 0))}
                            maxDate={maxDate}
                          />
                          {localErrors?.sales_start && (
                            <p className="text-red-600 text-sm mt-1">
                              {localErrors.sales_start?.message}
                            </p>
                          )}
                        </div>
                      );
                    }}
                  />

                  <Controller
                    name="sales_end"
                    control={localControl}
                    rules={{
                      required: "Sales end date is required",
                      validate: (value) => {
                        const salesStart = localWatch("sales_start");
                        if (
                          salesStart &&
                          value &&
                          new Date(value) < new Date(salesStart)
                        ) {
                          return "Sales end date must be on or after sales start date";
                        }
                        return true;
                      },
                    }}
                    render={({ field }: any) => (
                      <div>
                        <label className="text-sm font-semibold text-black mb-1">
                          Sales End
                          <span className="text-black ml-1">*</span>
                        </label>
                        <DatePickerInput
                          {...field}
                          placeholder="Pick date"
                          value={field.value ?? null}
                          size="md"
                          radius={5}
                          minDate={
                            localWatch("sales_start") ||
                            new Date(new Date().setHours(0, 0, 0, 0))
                          }
                          maxDate={
                            watch("event_type") === "Multi Day Event"
                              ? watch("end_date") || undefined
                              : watch("start_date") || undefined
                          }
                        />
                        {localErrors?.sales_end && (
                          <p className="text-red-600 text-sm mt-1">
                            {localErrors.sales_end?.message}
                          </p>
                        )}
                      </div>
                    )}
                  />

                  <Controller
                    name="start_time"
                    control={localControl}
                    rules={{ required: "Start time is required" }}
                    render={({ field }: any) => (
                      <FormInput
                        label="Start Time *"
                        name="start_time"
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={localErrors?.start_time?.message}
                        type="time"
                      />
                    )}
                  />

                  <Controller
                    name="end_time"
                    control={localControl}
                    rules={{
                      required: "End time is required",
                      validate: (endTime) => {
                        const startTime = localWatch("start_time");
                        const eventType = watch("event_type");
                        const eventStartDate = watch("start_date");
                        if (!startTime || !endTime) {
                          return "End time is required";
                        }

                        const startDateTime = new Date(
                          `${eventStartDate}T${startTime}`
                        );
                        const endDateTime = new Date(
                          `${
                            eventType === "Multi Day Event"
                              ? watch("end_date")
                              : eventStartDate
                          }T${endTime}`
                        );

                        if (eventType === "Multi Day Event") {
                          return (
                            endDateTime > startDateTime ||
                            "For multi-day events, end time must be after start time across days"
                          );
                        } else {
                          const start = new Date(`1970-01-01T${startTime}`);
                          const end = new Date(`1970-01T${endTime}`);
                          return (
                            end > start || "End time must be after start time"
                          );
                        }
                      },
                    }}
                    render={({ field }: any) => (
                      <FormInput
                        label="End Time *"
                        name="end_time"
                        value={field.value}
                        onChange={field.onChange}
                        onBlur={field.onBlur}
                        error={localErrors?.end_time?.message}
                        type="time"
                      />
                    )}
                  />
                </div>

                <div className="flex justify-end mt-4">
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 text-white text-sm rounded-md font-medium hover:bg-blue-700"
                  >
                    Create
                  </button>
                </div>
              </div>
            </form>
          )}

          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={() => setShowForm(true)}
              className={`px-4 py-2 border border-black text-sm rounded-md font-medium`}
            >
              Add New Ticket
            </button>
          </div>

          <div className="flex justify-end gap-3 mt-6">
            <button
              type="button"
              className="px-4 py-2 border border-black text-sm rounded-md font-medium hover:bg-gray-100"
              onClick={back}
            >
              Previous
            </button>
            <button
              type="button"
              onClick={handleSubmit(next)}
              className="px-4 py-2 bg-green-600 text-white text-sm rounded-md font-medium hover:bg-green-700"
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateTicket;
