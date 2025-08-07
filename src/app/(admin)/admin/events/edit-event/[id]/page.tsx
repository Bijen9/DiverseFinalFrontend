"use client";
import { useEffect, useState } from "react";
import { Stepper, Button, Group } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import CreateEventForm from "../../../../../../components/CreateEventsForms/create-event/page";
import CreateTicket from "../../../../../../components/CreateEventsForms/create-ticket/page";
import CreateReviewPublish from "../../../../../../components/CreateEventsForms/create-review-publish/page";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useForm } from "react-hook-form";
import { APIAddEvents, APIGetSingleEvent, APIUpdateEvent } from "../../../../../../api/event";
import { EventsDTO } from "../../../../../../utils/eventsDTO";
import showNotify from "../../../../../../utils/notify";
import {useParams, useRouter} from "next/navigation";
import { parseISO } from "date-fns";
import { GetRequest } from "../../../../../../plugins/https";



const EventStepper = () => {
  const isMobile = useMediaQuery("(max-width: 768px)");
  const [active, setActive] = useState(0);
  const [formData, setFormData] = useState({});
  const [eventDetails, setEventDetails] = useState<any>();
  const [loading, setLoading] = useState(false);
  const [formReady, setFormReady] = useState(false);
  const router = useRouter();

  const params = useParams();
const id = params.id as string;
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    trigger,
    watch,
    reset,
    formState: { errors },
  } = useForm<any>({
     mode: "onSubmit", 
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
      tickets: [
        {
          ticket_heading: "",
          type: "",
          total_quantity: "",
          price: "",
          price_for_child: "",
          sales_start: null,
          sales_end: null,
          start_time: "",
          end_time: "",
        },
      ],
    },
  });




    const getEventsDetails = async () => {
      try {
        const response = await GetRequest(`events/one/${id}`);
        setEventDetails(response?.data)
      
      } catch (error) {
        console.error("Failed to fetch event items", error);
      }
    };

    useEffect(()=>{getEventsDetails()},[])
 
    useEffect(() => {
  if (eventDetails) {
    // Set event fields
    setValue("event_title", eventDetails.event_title || "");
    setValue("event_summary", eventDetails.event_summary || "");
    setValue("overview", eventDetails.overview || "");
    setValue("what_to_expect", eventDetails.what_to_expect || "");
    setValue("whats_included", eventDetails.whats_included || "");
    setValue("what_to_bring", eventDetails.what_to_bring || "");
    setValue("image", eventDetails?.image || "");
    setValue("event_type", eventDetails.event_type || "Single Day Event");
    setValue("start_date", eventDetails.start_date ? parseISO(eventDetails.start_date) : null);
    setValue("end_date", eventDetails.end_date ? parseISO(eventDetails.end_date) : null);
    setValue("start_time", eventDetails.start_time || "");
    setValue("end_time", eventDetails.end_time || "");
    setValue("map_url", eventDetails.map_url || "");
    setValue("venue_name", eventDetails.venue_name || "");
    setValue("meta_title", eventDetails.meta_title || "");
    setValue("meta_description", eventDetails.meta_description || "");
    setValue("meta_keywords", eventDetails.meta_keywords || "");
    setValue("highlights", eventDetails.highlights || []);
    setValue("event_category", eventDetails.event_category || "");

    // Format and set ticket dates safely
    const formattedTickets = eventDetails.tickets.map((ticket: any) => ({
      ...ticket,
      sales_start: ticket.sales_start ? new Date(ticket.sales_start) : null,
      sales_end: ticket.sales_end ? new Date(ticket.sales_end) : null,
      start_time: ticket.start_time ?? "",
      end_time: ticket.end_time ?? "",
    }));

    reset({
  ...eventDetails,
  tickets: formattedTickets,
});
    // Now that everything is set, trigger full validation
     trigger().then(() => {
      setFormReady(true); // Only mark form as ready after trigger completes
    });
  }
}, [eventDetails, setValue, trigger]);

  const next = () => setActive((prev) => (prev < 3 ? prev + 1 : prev));
  const prev = () => setActive((prev) => (prev > 0 ? prev - 1 : prev));
  const onSubmit = async (data: any) => {
    try {
      setLoading(true);

      const formattedData = EventsDTO.send(data);
      const res = await APIUpdateEvent(id,formattedData);

      showNotify("success", "Event Updated successfully!");
      router.back();
      setLoading(false);
    } catch (error) {
      setLoading(false);
      showNotify("error", "Couldnt update event");
      alert(error);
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
        const isFormReady = watch("start_date") !== null && watch("event_type");

if (!isFormReady && !formReady) return null;

        return (
          <CreateTicket
            errors={errors}
            watch={watch}
            getValues={getValues}
            handleSubmit={handleSubmit}
            control={control}
            setValue={setValue}
            trigger={trigger}
            next={next}
            back={prev}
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
        <span className="text-gray-800 truncate font-semibold">Edit Event</span>
      </div>

      <div className="flex  flex-col-reverse md:flex-row md:space-x-10">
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
              orientation="horizontal"
              onStepClick={setActive}
              allowNextStepsSelect={false}
            >
              <Stepper.Step description="Create event" />
              <Stepper.Step description="Add tickets" />
              <Stepper.Step
                description="Review & publish"
                onSubmit={onSubmit}
              />
            </Stepper>
          ) : (
            <Stepper
              key="vertical"
              active={active}
              orientation="vertical"
              onStepClick={setActive}
              allowNextStepsSelect={false}
            >
              <Stepper.Step label="Step 1" description="Create event" />
              <Stepper.Step label="Step 2" description="Add tickets" />
              <Stepper.Step label="Step 3" description="Review & publish" />
            </Stepper>
          )}
        </div>
      </div>
    </>
  );
};
export default EventStepper;
