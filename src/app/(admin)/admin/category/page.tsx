"use client";

import React, { useEffect, useState } from "react";
import { Table, Switch, Button, Modal, Pagination } from "@mantine/core";
import { Edit, Plus, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetRequest, PatchRequest, DeleteRequest } from "../../../../plugins/https";
import showNotify from "../../../../utils/notify";
import { useDisclosure } from "@mantine/hooks";

type CategoryType = {
  id: string;
  name: string;
  type: "BLOG" | "GALLERY" | "EVENT";
  isActive: boolean;
  created_at: string;
};

type PaginationMeta = {
  page: number;
  limit: number;
  totalPages: number;
};

const Category = () => {
  const router = useRouter();
  const [allCategories, setAllCategories] = useState<CategoryType[]>([]);
  const [page, setPage] = useState(1);
  const limit = 6;
  const [totalPages, setTotalPages] = useState(1);
  const [opened, { open, close }] = useDisclosure(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchCategories = async () => {
    try {
      const response = await GetRequest(`/categories?page=${page}&limit=${limit}`);
      setTotalPages(response?.data?.totalPages || 1);


      const valid = Array.isArray(response?.data?.data) ? response.data.data : [];

      setAllCategories(valid);


    } catch (error) {
      console.error("Failed to fetch categories:", error);
      showNotify("error", "Failed to load categories.");
    }
  };

  useEffect(() => {
    fetchCategories();
  }, [page]);

  const handleAddCategory = () => {
    router.push("/admin/category/create-category");
  };

  const handleToggle = async (id: string, currentStatus: boolean) => {
    try {
      await PatchRequest(`/categories/${id}`, {
        isActive: !currentStatus,
      });
      showNotify("success", "Category status updated");
      fetchCategories();
    } catch (error) {
      console.error("Failed to toggle status:", error);
      showNotify("error", "Failed to update category status");
    }
  };

  const onDelete = (id: string) => {
    setDeleteId(id);
    open();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;

    try {
      await DeleteRequest(`/categories/${deleteId}`);
      showNotify("success", "Category deleted successfully!");
      fetchCategories();
    } catch (error) {
      console.error("Delete failed:", error);
      showNotify("error", "Failed to delete category.");
    } finally {
      setDeleteId(null);
      close();
    }
  };

  const rows = allCategories.map((cat, index) => (
    <Table.Tr key={cat.id}>
      {/* <Table.Td className="py-1">{index}</Table.Td> */}
      <Table.Td className="py-1">{cat.name}</Table.Td>
      <Table.Td className="py-1 text-xs font-bold">{cat.type}</Table.Td>
      <Table.Td className="py-1">
        <Switch
          checked={cat.isActive}
          onChange={() => handleToggle(cat.id, cat.isActive)}
          label={cat.isActive ? "Active" : "Inactive"}
          color="teal"
          styles={{ label: { fontSize: "0.9rem" } }}
        />
      </Table.Td>
      <Table.Td className="py-1">
        <div className="flex gap-x-2">
          <Button
            variant="default"
            size="xs"
            onClick={() => router.push(`/admin/category/${cat.id}`)}
            leftSection={<Edit size={16} />}
          >
            Edit
          </Button>
          {/* <Button
            variant="default"
            color="red"
            size="xs"
            onClick={() => onDelete(cat.id)}
            leftSection={<Trash2 size={16} />}
          >
            Remove
          </Button> */}
        </div>
      </Table.Td>
    </Table.Tr>
  ));

  return (
    <>
      <div className="flex gap-2 justify-between mb-3 items-center overflow-hidden">
        <h1 className="whitespace-nowrap text-xl md:text-3xl font-bold text-black font-body">
          List of Categories
        </h1>
        <button
          type="button"
          className="bg-white text-[10px] sm:text-xs md:text-sm whitespace-nowrap text-black px-3 py-1 sm:px-4 sm:py-2 md:px-6 md:py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center shadow-sm"
          onClick={handleAddCategory}
        >
          <Plus size={20} className="mr-2" />
          Add New Category
        </button>
      </div>

      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <Table
            horizontalSpacing="xl"
            verticalSpacing="md"
            highlightOnHover
            withTableBorder
            className="min-w-[600px] w-full border-separate border-spacing-y-1"
          >
            <Table.Thead className="text-left">
              <Table.Tr>
                {/* <Table.Th>S.No.</Table.Th> */}
                <Table.Th>Category</Table.Th>
                <Table.Th>Type</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th>Action</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>{rows}</Table.Tbody>
          </Table>
        </div>
      </div>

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

      <Modal opened={opened} onClose={close} title="Confirm Delete" centered size="sm">
        <p className="text-gray-700 mb-4">Are you sure you want to delete this category?</p>
        <div className="flex justify-end gap-3">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button color="red" onClick={confirmDelete} bg="red">
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default Category;
