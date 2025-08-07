"use client";

import React, { useEffect, useState } from "react";
import { Table, Switch, Button, Modal, Pagination } from "@mantine/core";
import { Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetRequest, PatchRequest, DeleteRequest } from "../plugins/https";
import showNotify from "../utils/notify";
import { useDisclosure } from "@mantine/hooks";

type Blog = {
  id: string;
  blog_slug: string;
  blog_title: string;
  created_at: string;
  isActive: boolean;
};

const TableContent = () => {
  const router = useRouter();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
   const [page, setPage] = useState(1);
   const limit = 6;
   const [totalPages, setTotalPages] = useState(1);

  const [opened, { open, close }] = useDisclosure(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchBlogs = async () => {
    try {
      const response = await GetRequest(`blogs?page=${page}&limit=${limit}`);
      setBlogs(response.data.data);
      setTotalPages(response?.data?.totalPages || 1);

    } catch (error) {
      console.error("Failed to fetch blogs:", error);
      setBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await PatchRequest(`/blogs/${id}`, {
        isActive: !currentStatus,
      });
      await fetchBlogs();
      showNotify("success", "Blog status updated");
    } catch (error) {
      console.error("Error updating blog status:", error);
      showNotify("error", "Failed to update blog status");
    }
  };

  const onEdit = (slug: string) => {
    router.push(`/admin/blogs/${slug}`);
  };

  const onDelete = (id: string) => {
    setDeleteId(id);
    open();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      await DeleteRequest(`/blogs/${deleteId}`);
      setBlogs((prev) => prev.filter((b) => b.id !== deleteId));
      showNotify("success", "Blog deleted successfully!");
    } catch (error) {
      console.error("Delete failed:", error);
      showNotify("error", "Failed to delete blog.");
    } finally {
      setDeleteId(null);
      close();
    }
  };

  const rows = Array.isArray(blogs)
    ? blogs.map((blog, index) => (
        <Table.Tr key={blog.id}>
          <Table.Td className="py-1">{blog.blog_title}</Table.Td>
          <Table.Td className="py-1">
            {new Date(blog.created_at).toLocaleDateString()}
          </Table.Td>
          <Table.Td className="py-1">
            <Switch
              checked={blog?.isActive}
              onChange={() => handleToggle(blog.id, blog.isActive)}
              label={blog?.isActive ? "Active" : "Inactive"}
              color="teal"
              styles={{ label: { fontSize: "0.9rem" } }}
            />
          </Table.Td>
          <Table.Td className="py-1">
            <div className="flex gap-x-2">
              <Button
                variant="default"
                onClick={() => onEdit(blog.blog_slug)}
                leftSection={<Edit size={16} />}
                size="xs"
              >
                Edit
              </Button>

              <Button
                variant="default"
                color="red"
                onClick={() => onDelete(blog.id)}
                leftSection={<Trash2 size={16} />}
                size="xs"
              >
                Remove
              </Button>
            </div>
          </Table.Td>
        </Table.Tr>
      ))
    : null;

  if (loading) return <p className="text-center mt-4">Loading...</p>;

  return (
    <>
      <Table
        horizontalSpacing="xl"
        verticalSpacing="md"
        highlightOnHover
        withTableBorder
        className="min-w-[600px] font-body w-full border-separate border-spacing-y-1"
      >
        <Table.Thead className="text-left font-body">
          <Table.Tr>
            <Table.Th>Blog Title</Table.Th>
            <Table.Th>Added on</Table.Th>
            <Table.Th>Status</Table.Th>
            <Table.Th>Action</Table.Th>
          </Table.Tr>
        </Table.Thead>
        <Table.Tbody>{rows}</Table.Tbody>
      </Table>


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
        className="font-body"
      >
        <p className="text-black mb-4">
          Are you sure you want to delete this blog?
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
    </>
  );
};

export default TableContent;
