"use client";
import { useState } from "react";
import { Stepper, Button, Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import CreateEventForm from "../../../../../components/CreateEventsForms/create-event/page";
import CreateTicket from "../../../../../components/CreateEventsForms/create-ticket/page";
import CreateReviewPublish from "../../../../../components/CreateEventsForms/create-review-publish/page";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { APIAddEvents } from "../../../../../api/event";
import { EventsDTO } from "../../../../../utils/eventsDTO";
import showNotify from "../../../../../utils/notify";
import { useRouter } from "next/navigation";

const EventStepper = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [active, setActive] = useState(0);
  const [formData, setFormData] = useState({});
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    watch,
    reset,
    trigger,
    formState: { errors },
  } = useForm<any>({
    mode: "onSubmit", 
    reValidateMode: "onChange",
    defaultValues: {
      event_title: "",
      event_summary: "",
      overview: "",
      what_to_expect: "",
      whats_included: "",
      what_to_bring: "",
      image: "",
      event_type: "Single Day Event",
      start_date: null,
      end_date: null,
      start_time: "",
      end_time: "",
      map_url: "",
      venue_name: "",
      meta_title: "",
      meta_description: "",
      meta_keywords: "",
      highlights: [],
      event_category: "",
      tickets: [], // Initialize as empty array
      
    },
  });
  const isTicketValid = (item: any) => {
    // String fields: must be non-empty after trimming
    const stringFields = [item.ticket_heading];
    const isStringFieldsValid = stringFields.every(
        (field) => field && field.trim() !== ""
    );

    // Numeric fields: must be non-empty and a valid number
    const numericFields = [item.total_quantity];
    if (item.type === "paid") {
      numericFields.push(item.price);
      // price_for_child is optional for paid tickets
      if (item.price_for_child) {
        numericFields.push(item.price_for_child);
      }
    }
    const isNumericFieldsValid = numericFields.every(
        (field) => field !== undefined && field !== null && field !== "" && !isNaN(field)
    );

    return isStringFieldsValid && isNumericFieldsValid;
  };

  const next = () => {
    const { event_title, map_url, image ,venue_name,start_time,start_date,end_time } = getValues();
    if (active === 0) {
      if (!event_title.trim()) {
        showNotify("error", "Event title is required to proceed.");
        return;
      }
      if (!map_url.trim()) {
        showNotify("error", "Location (map URL) is required to proceed.");
        return;
      }
      if (!image.trim()) {
        showNotify("error", "Event image is required to proceed.");
        return;
      }
      if (!venue_name.trim()) {
        showNotify("error", "Venue Name is required to proceed.");
        return;
      }
      if (!start_time.trim()) {
        showNotify("error", "Start Time is required to proceed.");
        return;
      }
      if (!start_date.trim()) {
        showNotify("error", "Start Date is required to proceed.");
        return;
      }
//       if (!end_time.trim()) {
//   showNotify("error", "End Time is required to proceed.");
//   return;
// }
// const start = new Date(`1970-01-01T${start_time}`);
// const end = new Date(`1970-01-01T${end_time}`);
// if (end <= start) {
//   showNotify("error", "End time must be after start time.");
//   return;
// }

    }
    if (active === 1) {
      const tickets = getValues("tickets") || [];
      if (tickets.length === 0 || !tickets.some(isTicketValid)) {
        showNotify("error", "Please add at least one valid ticket to proceed.");
        return;
      }
    }
    setActive((prev) => (prev < 3 ? prev + 1 : prev));
  };

  const prev = () => setActive((prev) => (prev > 0 ? prev - 1 : prev));

  const onSubmit = async (data: any) => {
    try {
      setLoading(true);
      const formattedData = EventsDTO.send(data);
      const res = await APIAddEvents(formattedData);
      showNotify("success", "Event published successfully!");
      router.back();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      showNotify("error", "Couldn't add event");
      
    }
  };

  const renderForm = () => {
    switch (active) {
      case 0:
        return (
            <CreateEventForm
                errors={errors}
                watch={watch}
                getValues={getValues}
                handleSubmit={handleSubmit}
                control={control}
                setValue={setValue}
                next={next}
                back={prev}
                trigger={trigger}
            />
        );
      case 1:
        return (
            <CreateTicket
                errors={errors}
                watch={watch}
                getValues={getValues}
                handleSubmit={handleSubmit}
                control={control}
                setValue={setValue}
                next={next}
                back={prev}
                trigger={trigger}
            />
        );
      case 2:
        return (
            <CreateReviewPublish
                errors={errors}
                watch={watch}
                getValues={getValues}
                handleSubmit={handleSubmit}
                control={control}
                setValue={setValue}
                next={next}
                back={prev}
                onSubmit={onSubmit}
                eventData={{
                  highlights: "Sport Event",
                }}
            />
        );
      default:
        return null;
    }
  };

  return (
      <>
        <div className="flex items-center text-xs sm:text-sm text-gray-600 mb-4">
          <Link
              href="/admin/events"
              className="flex items-center hover:text-gray-800 font-semibold"
          >
            Events
          </Link>
          <ChevronRight size={20} className="mx-1" />
          <span className="text-gray-800 truncate font-semibold cursor-pointer">
          Create New Event
        </span>
        </div>

        <div className="flex flex-col-reverse md:flex-row md:space-x-10">
          <div className="md:w-3/4 w-full">
            {renderForm()}

            <Group justify="start" mt="xl">
              {active > 0 && (
                  <Button className="invisible" variant="default" onClick={prev}>
                    Back
                  </Button>
              )}
              {active < 2 && (
                  <Button className="invisible" onClick={next}>
                    Next
                  </Button>
              )}
            </Group>
          </div>

          <div className="mt-10 md:mt-10 md:w-1/4">
            {isMobile ? (
                <Stepper
                    key="horizontal"
                    active={active}
                    color="rgba(0, 0, 0, 1)"
                    size="xs"
                    orientation="horizontal"
                    onStepClick={setActive}
                    allowNextStepsSelect={false}
                >
                  <Stepper.Step description="Create event" />
                  <Stepper.Step description="Add tickets" />
                  <Stepper.Step description="Review & publish" />
                </Stepper>
            ) : (
                <Stepper
                    key="vertical"
                    active={active}
                    color="rgba(0, 0, 0, 1)"
                    size="xs"
                    orientation="vertical"
                    onStepClick={setActive}
                    allowNextStepsSelect={false}
                >
                  <Stepper.Step label="Create event" description="Step 1" />
                  <Stepper.Step label="Add tickets" description="Step 2" />
                  <Stepper.Step label="Review & Publish" description="Step 3" />
                </Stepper>
            )}
          </div>
        </div>
      </>
  );
};

export default EventStepper;