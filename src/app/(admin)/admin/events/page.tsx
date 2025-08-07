"use client";

import React, { useEffect, useState } from "react";
import { Plus, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { useDisclosure } from "@mantine/hooks";
import { Button, Modal, Pagination, Switch } from "@mantine/core";
import { DeleteRequest, GetRequest } from "../../../../plugins/https";
import { APIGetEvents, APIGetPastEvents } from "../../../../api/event";
import showNotify from "../../../../utils/notify";

const EventItem = ({ event, isPastEvent, getEvents,getPastEvents }: any) => {
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [opened, { open, close }] = useDisclosure(false);
  const router = useRouter();

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await GetRequest(`events/${id}/status`);
      getPastEvents()
      getEvents();
    } catch (error) {
      console.error("Error updating event status:", error);
    }
  };

  const onDelete = (id: string) => {
    setDeleteId(id);
    open();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      await DeleteRequest(`/events/${deleteId}`);
      getEvents();
      close();
      showNotify("success", "Event deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      showNotify("error", "Failed to delete event.");
    } finally {
      setDeleteId(null);
      close();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 flex items-center justify-between mb-4 hover:shadow-md transition-shadow">
      <div className="flex items-center flex-1">
        <img
          src={event?.image}
          alt={event?.highlights}
          className="w-16 h-16 object-cover rounded-md mr-6 flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-bold font-body text-wrap text-black text-lg mb-1 ">
            {event?.event_title}
          </h3>
          <p className="text-gray-600 text-sm">
            Event date: {event?.start_date}
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-6 flex-shrink-0">
        
          <span
            className={`font-medium text-sm ${
              event?.isActive ? "text-green-600" : "text-red-600"
            }`}
          >
            <Switch
              checked={event?.isActive}
              onChange={() => handleToggle(event.id, event.isActive)}
              label={event?.isActive ? "Active" : "Inactive"}
              color="teal"
              styles={{ label: { fontSize: "0.9rem" } }}
            />
          </span>
     

        {!isPastEvent && (
          <div className="flex items-center space-x-3">
            <button
              className="flex items-center space-x-2 px-4 py-2 cursor-pointer rounded-md bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
              onClick={() =>
                router.push(`/admin/events/edit-event/${event?.id}`)
              }
            >
              <Edit size={16} />
              <span className="text-sm font-medium">Edit</span>
            </button>
            <Button variant="default" onClick={() => onDelete(event?.id)}>
              Remove
            </Button>
          </div>
        )}

        {isPastEvent && (
          <div className="flex items-center space-x-3">
            <button
              className="flex items-center space-x-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
              onClick={() => router.push(`/admin/events/${event?.id}`)}
            >
              <span className="text-sm font-medium">Add Event Photos</span>
            </button>
          </div>
        )}
      </div>

      <Modal
        opened={opened}
        onClose={close}
        title="Confirm Delete"
        centered
        size="sm"
        className="font-body"
      >
        <p className="text-black mb-4">
          Are you sure you want to delete this event?
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button color="red" onClick={confirmDelete} bg={"red"}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

const EventsComponent = () => {
  const [eventitems, setEventItems] = useState<any[]>([]);
  const [pastEvents, setPastEvents] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const limit = 6;
  const [totalPages, setTotalPages] = useState(1);
  const [pastPage, setPastPage] = useState(1);
  const [totalPastPages, setTotalPastPages] = useState(1);

  const router = useRouter();

  const getEvents = async () => {
    try {
      const response = await GetRequest(`/events?limit=${limit}&page=${page}`);
      setEventItems(response?.data?.data || []);
      setTotalPages(response?.data?.totalPages);
    } catch (error) {
      console.error("Failed to fetch event items", error);
    }
  };

  const getPastEvents = async () => {
    try {
      const response = await GetRequest(
        `/events/past?limit=${limit}&page=${pastPage}`
      );
      setPastEvents(response?.data?.data || []);
      setTotalPastPages(response?.data?.totalPages);
    } catch (error) {
      console.error("Failed to fetch event items", error);
    }
  };

  useEffect(() => {
    getEvents();
  }, [page]);
  useEffect(() => {
    getPastEvents();
  }, [pastPage]);

  const handleCreateEventButton = () => {
    router.push("/admin/events/add-event");
  };

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold font-body text-black">Events</h1>
        <button
          onClick={handleCreateEventButton}
          className="bg-green-500 text-white px-6 py-3 cursor-pointer rounded-lg hover:bg-green-600 transition-colors flex items-center font-medium shadow-sm"
        >
          <Plus size={20} className="mr-2" />
          Create new Event
        </button>
      </div>

      <section className="mb-12">
        <h2 className="text-2xl font-bold font-body text-black mb-6">
          New Events
        </h2>
        <div className="space-y-4">
          {eventitems.map((event) => (
            <EventItem
              key={event.id}
              event={event}
              isNewEvent={true}
              getEvents={getEvents}
              getPastEvents={getPastEvents}
            />
          ))}
        </div>
        {/* Pagination for new events */}
        {/* <PaginationField
          data={eventitems}
          perPage={1}
          onPageChange={'setPaginatedEvents}
        /> */}
        <div className="flex justify-center mt-6">
          <Pagination
            total={totalPages}
            value={page}
            onChange={setPage}
            size="sm"
            styles={{
              control: {
                fontWeight: 600,
              },
            }}
          />
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold font-body text-black mb-6">
          Past Events
        </h2>
        <div className="space-y-4">
          {pastEvents.map((event) => (
            <EventItem
              key={event.id}
              event={event}
              isPastEvent={true}
              isNewEvent={false}
              getPastEvents={getPastEvents}
            />
          ))}
        </div>
        {/* Pagination for past events */}
        {/* <PaginationField
          data={pastEvents}
          perPage={1}
          onPageChange={setPaginatedPastEvents}
        /> */}
        <div className="flex justify-center mt-6">
          <Pagination
            total={totalPastPages}
            value={pastPage}
            onChange={setPastPage}
            size="sm"
            styles={{
              control: {
                fontWeight: 600,
              },
            }}
          />
        </div>
      </section>
    </>
  );
};

export default EventsComponent;
