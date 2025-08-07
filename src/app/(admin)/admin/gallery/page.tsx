"use client";

import React, { useEffect, useState } from "react";
import { Plus, Trash2, Edit } from "lucide-react";
import { useRouter } from "next/navigation";
import { GetRequest, DeleteRequest } from "../../../../plugins/https";
import showNotify from "../../../../utils/notify";
import { Modal, Button, Pagination } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Image from "next/image";

// Types
type GalleryItem = {
  id: string;
  title: string;
  assetUrl: string;
  thumbnailUrl: string;
  created_at: string;
  itemType: "IMAGE" | "VIDEO";
};

const GalleryComponent = () => {
  const router = useRouter();

  const [images, setImages] = useState<GalleryItem[]>([]);
  const [videos, setVideos] = useState<GalleryItem[]>([]);
  const [loadingImages, setLoadingImages] = useState(true);
  const [loadingVideos, setLoadingVideos] = useState(true);

  const [imagePage, setImagePage] = useState(1);
  const [videoPage, setVideoPage] = useState(1);
  const [limit]= useState(4)
  const [imageTotalPages, setImageTotalPages] = useState(1);
  const [videoTotalPages, setVideoTotalPages] = useState(1);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [opened, { open, close }] = useDisclosure(false);

  const fetchImages = async () => {
    try {
      setLoadingImages(true);
      const res = await GetRequest(`/gallery/images?limit=${limit}&page=${imagePage}`);
      setImages(res?.data?.data || []);
      setImageTotalPages(res?.data?.totalPages || 1);
    } catch (err) {
      showNotify("error", "Failed to load images.");
    } finally {
      setLoadingImages(false);
    }
  };

  const fetchVideos = async () => {
    try {
      setLoadingVideos(true);
      const res = await GetRequest(`/gallery/videos?limit=${limit}&page=${videoPage}`);

      setVideos(res?.data?.data || []);
      setVideoTotalPages(res?.data?.totalPages || 1);
    } catch (err) {
      showNotify("error", "Failed to load videos.");
    } finally {
      setLoadingVideos(false);
    }
  };

  useEffect(() => {
    fetchImages();
  }, [imagePage]);

  useEffect(() => {
    fetchVideos();
  }, [videoPage]);

  const onEdit = (id: string, type: "IMAGE" | "VIDEO") => {
    router.push(`/admin/gallery/${type.toLowerCase()}/${id}?itemType=${type}`);
  };

  const handleDelete = (id: string) => {
    setDeleteId(id);
    open();
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await DeleteRequest(`/gallery/${deleteId}`);
      showNotify("success", "Item deleted successfully.");
      fetchImages();
      fetchVideos();
    } catch (err) {
      showNotify("error", "Failed to delete item.");
    } finally {
      setDeleteId(null);
      close();
    }
  };

  const handleAddImagesButton = () => router.push("/admin/gallery/image/add-image");
  const handleAddVideosButton = () => router.push("/admin/gallery/video/add-video");

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-left mb-8 font-body text-black">Gallery</h1>

      {/* Images Section */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold font-body text-black">Images</h2>
        <button
          className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center shadow-sm"
          onClick={handleAddImagesButton}
        >
          <Plus size={20} className="mr-2" />
          Add Image
        </button>
      </div>

      {loadingImages ? (
        <p>Loading images...</p>
      ) : images.length === 0 ? (
        <p>No images found.</p>
      ) : (
        <>
          <div className="space-y-4">
            {images.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                type="IMAGE"
                onEdit={onEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
          {imageTotalPages > 1 && (
            <Pagination
              className="flex justify-center mt-8"
              total={imageTotalPages}
              value={imagePage}
              onChange={setImagePage}
              size="sm"
            />
          )}
        </>
      )}

      {/* Videos Section */}
      <div className="flex justify-between items-center mt-12 mb-6">
        <h2 className="text-2xl font-bold text-black font-body">Videos</h2>
        <button
          className="bg-white text-black px-6 py-2 rounded-lg hover:bg-gray-200 transition-colors flex items-center shadow-sm"
          onClick={handleAddVideosButton}
        >
          <Plus size={20} className="mr-2" />
          Add Video
        </button>
      </div>

      {loadingVideos ? (
        <p>Loading videos...</p>
      ) : videos.length === 0 ? (
        <p>No videos found.</p>
      ) : (
        <>
          <div className="space-y-4">
            {videos.map((item) => (
              <GalleryCard
                key={item.id}
                item={item}
                type="VIDEO"
                onEdit={onEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
          {videoTotalPages > 1 && (
            <Pagination
              className="flex justify-center mt-8"
              total={videoTotalPages}
              value={videoPage}
              onChange={setVideoPage}
              size="sm"
            />
          )}
        </>
      )}

      {/* Delete Confirmation Modal */}
      <Modal opened={opened} onClose={close} title="Confirm Delete" centered size="sm">
        <p className="text-gray-700 mb-4">Are you sure you want to delete this gallery item?</p>
        <div className="flex justify-end gap-3">
          <Button variant="default" onClick={close}>
            Cancel
          </Button>
          <Button color="red" onClick={confirmDelete}>
            Delete
          </Button>
        </div>
      </Modal>
    </div>
  );
};

const GalleryCard = ({
  item,
  type,
  onDelete,
  onEdit,
}: {
  item: GalleryItem;
  type: "IMAGE" | "VIDEO";
  onDelete: (id: string) => void;
  onEdit: (id: string, type: "IMAGE" | "VIDEO") => void;
}) => {
  const imageSrc = type === "IMAGE" ? item.assetUrl : item.thumbnailUrl || item.assetUrl;

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 grid gap-4 sm:grid-cols-3 items-center">
      <div className="flex items-center gap-3">
        <Image
          height={1024}
          width={1024}
          src={imageSrc}
          alt={item.title}
          className="w-16 h-16 rounded object-cover"
        />
        <span className="font-medium">{item.title}</span>
      </div>

      <span className="text-gray-500 text-center sm:text-left">
        Updated on: {new Date(item.created_at).toLocaleDateString()}
      </span>

      <div className="flex justify-center sm:justify-end gap-3">
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
          onClick={() => onEdit(item.id, type)}
        >
          <Edit size={16} />
          <span>Edit</span>
        </button>
        <button
          className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
          onClick={() => onDelete(item.id)}
        >
          <Trash2 size={16} />
          <span>Remove</span>
        </button>
      </div>
    </div>
  );
};

export default GalleryComponent;
