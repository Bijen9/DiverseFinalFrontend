"use client";

import React, { useEffect, useState } from "react";
import { Table, Button, Badge, Modal, Pagination, Switch } from "@mantine/core";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetRequest, DeleteRequest, PatchRequest } from "../../../../plugins/https";
import showNotify from "../../../../utils/notify";
import { useDisclosure } from "@mantine/hooks";
import PaginationField from "../../../../components/pagination"; // Adjust path if needed


const UpdatesPage = () => {
  const router = useRouter();
  const [updates, setUpdates] = useState<any>([]);
   const [page, setPage] = useState(1);
   const limit = 6;
   const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  const [opened, { open, close }] = useDisclosure(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchAnnouncements = async () => {
    try {
      const response = await GetRequest(`/announcements?page=${page}&limit=${limit}`);
      setUpdates(response?.data.data);
      setTotalPages(response?.data?.totalPages || 1);
    } catch (error) {
      console.error("Failed to load announcements:", error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {

    fetchAnnouncements();
  }, [page]);

  const onEdit = (id: string) => {
    router.push(`/admin/updates/${id}`);
  };

  const onDelete = (id: string) => {
    setDeleteId(id);
    open();
  };

    const confirmDelete = async () => {
  if (!deleteId) return;

              try {
                await DeleteRequest(`/announcements/${deleteId}`);
      
                showNotify("success", "Announcement deleted successfully!");
                fetchAnnouncements()
              } catch (error) {
                console.error("Delete failed:", error);
                showNotify("error", "Failed to delete announcement.");
              } finally {
                close();
                setDeleteId(null);
              }
  };

    const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await PatchRequest(`/announcements/${id}`, {
        isActive: !currentStatus,
      });
      await fetchAnnouncements();
      showNotify("success", "Announcement status updated");
    } catch (error) {
      console.error("Error updating blog status:", error);
      showNotify("error", "Failed to update blog status");
    }
  };

  const rows = updates?.map((item:any, index:number) => (
    <Table.Tr key={item.id}>
      <Table.Td>{item?.title}</Table.Td>
      <Table.Td>{new Date(item?.created_at).toLocaleDateString()}</Table.Td>
      <Table.Td>
        <Badge color={item.type === "UPDATES" ? "green" : "blue"}>
          {item.type === "UPDATES" ? "Updates" : "Announcement"}
        </Badge>
      </Table.Td>
                <Table.Td className="py-1">
                  <Switch
                    checked={item?.isActive}
                    onChange={() => handleToggle(item?.id, item?.isActive)}
                    label={item?.isActive ? "Active" : "Inactive"}
                    color="teal"
                    styles={{ label: { fontSize: "0.9rem" } }}
                  />
                </Table.Td>
      <Table.Td>
        <div className="flex gap-2">
          <Button
            variant="default"
            size="xs"
            leftSection={<Edit size={14} />}
            onClick={() => onEdit(item.id)}
          >
            Edit
          </Button>

          <Button
            variant="default"
            size="xs"
            color="red"
            leftSection={<Trash2 size={14} />}
            onClick={() => onDelete(item.id)}
          >
            Remove
          </Button>
        </div>
      </Table.Td>
    </Table.Tr>
  ));
  if (loading) {
    return <p className="text-center mt-4">Loading...</p>;
  }

  return (
    <div className="p-6">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2 mb-4">
        <h2 className="whitespace-nowrap text-sm sm:text-base md:text-2xl font-bold font-body">
          Updates or Announcements
        </h2>
        <Button
          variant="outline"
          onClick={() => router.push("/admin/updates/create-update")}
          className="text-xs sm:text-sm md:text-base px-4 py-2"
        >
          + Add update
        </Button>
      </div>

      <div className="w-full overflow-x-auto">
        <Table
          withTableBorder
          highlightOnHover
          verticalSpacing="sm"
          horizontalSpacing="lg"
        >
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Title</Table.Th>
              <Table.Th>Added on</Table.Th>
              <Table.Th>Type</Table.Th>
              <Table.Th>Status</Table.Th>
              <Table.Th>Action</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>{rows}</Table.Tbody>
        </Table>
      </div>

      {/* Pagination using PaginationField */}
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

      <Modal
        opened={opened}
        onClose={close}
        title="Confirm Delete"
        centered
        size="sm"
      >
        <p className="text-gray-700 mb-4">
          Are you sure you want to delete this announcement?
        </p>
        <div className="flex justify-end gap-3">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button
            color="red"
            onClick={confirmDelete}
          >
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default UpdatesPage;
