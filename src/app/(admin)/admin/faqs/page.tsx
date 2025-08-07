"use client";

import React, { useEffect, useState } from "react";
import { Plus, Edit, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetRequest, DeleteRequest } from "../../../../plugins/https";
import showNotify from "../../../../utils/notify";
import { Modal, Button, Pagination } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

type FAQ = {
  id: number;
  question: string;
  answer: string;
};

const FAQsComponent = () => {
  const router = useRouter();
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 5; // same style as blogs, adjust as needed
  const [totalPages, setTotalPages] = useState(1);
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [opened, { open, close }] = useDisclosure(false);

  const fetchFaqs = async () => {
    setLoading(true);
    try {
      const response = await GetRequest(`/faqs?page=${page}&limit=${limit}`);
      setFaqs(response?.data?.data || []);
      setTotalPages(response?.data?.totalPages || 1);
    } catch (error) {
      console.error("Error fetching FAQs:", error);
      showNotify("error", "Failed to fetch FAQs");
      setFaqs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFaqs();
  }, [page]);

  const handleAddFaqs = () => {
    router.push("/admin/faqs/create-faqs");
  };

  const onDelete = (id: number) => {
    setDeleteId(id);
    open();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await DeleteRequest(`/faqs/${deleteId}`);
      showNotify("success", "FAQ deleted successfully!");
      fetchFaqs();
    } catch (error) {
      console.error("Error deleting FAQ:", error);
      showNotify("error", "Failed to delete FAQ. Please try again.");
    } finally {
      setDeleteId(null);
      close();
    }
  };

  return (
    <>
      <h1 className="text-3xl font-bold font-body text-black">FAQs</h1>

      <div className="flex justify-end items-center mt-8 mb-4">
        <button
          type="button"
          onClick={handleAddFaqs}
          className="bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center font-medium shadow-sm"
        >
          <Plus size={20} className="mr-2" />
          Add New FAQs
        </button>
      </div>

      <div>
        {loading ? (
          <p className="text-gray-600">Loading FAQs...</p>
        ) : faqs.length === 0 ? (
          <p className="text-gray-600">No FAQs available.</p>
        ) : (
          faqs.map((faq) => (
            <div key={faq.id} className="bg-white rounded-lg shadow-sm p-8 mb-3">
              <div className="md:flex justify-between">
                <div>
                  <span className="font-medium text-gray-700">Q. {faq.question}</span>
                  <p className="flex gap-1 font-normal text-gray-700">
                    <span>A.</span>
                    <span dangerouslySetInnerHTML={{ __html: faq.answer }} />
                  </p>
                </div>

                <div className="flex gap-4 mt-4 md:mt-0">
                  <button
                    type="button"
                    onClick={() => router.push(`/admin/faqs/${faq.id}`)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
                  >
                    <Edit size={16} />
                    <span className="text-sm font-medium">Edit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => onDelete(faq.id)}
                    className="flex items-center space-x-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 transition-colors text-gray-700"
                  >
                    <Trash2 size={16} />
                    <span className="text-sm font-medium">Remove</span>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-10">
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
      )}

      <Modal opened={opened} onClose={close} title="Confirm Delete" centered size="sm" className="font-body">
        <p className="text-gray-700 mb-4">Are you sure you want to delete this FAQ?</p>
        <div className="flex justify-end gap-3">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button color="red" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </>
  );
};

export default FAQsComponent;
