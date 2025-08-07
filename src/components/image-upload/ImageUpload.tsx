import { Dropzone, IMAGE_MIME_TYPE } from "@mantine/dropzone";
import {
  Group,
  Modal,
  Text,
  useMantineTheme,
  Loader,
  ActionIcon,
  Badge,
} from "@mantine/core";
import { useState } from "react";
import { Controller } from "react-hook-form";
import Image from "next/image";
// import { handleImageCompression } from "../components/image-upload/imageCompression";
import { CloudUpload, X } from "lucide-react";

const ImageUpload = ({
  control,
  setValue,
  errors,
  getValues,
  value,
  handleLoading,
  final,
  index,
  rules,
  keys,
}: any) => {
  const theme = useMantineTheme();
  const [opened, setOpened] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadCoverImg, setUploadCoverImg] = useState("");
  const [invalid, setInvalid] = useState(false);
  const appId: any = process.env.NEXT_PUBLIC_IMAGE_APP_ID;
  const fileType: any = process.env.NEXT_PUBLIC_IMAGE_FILE_TYPE;
    
  const uploadImage = async (files: any) => {

    let formData = new FormData();
    formData.append("appId", appId);
    formData.append("fileType", fileType);
    formData.append("userId", "1");
    formData.append("image", files[0]);
    setIsLoading(true);
    setInvalid(false);
    try {
      const res = await fetch("https://image.ktmbees.com/storeImage", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (keys) {
        setValue(`${final}.${index}.${keys}`, json.Location);
      } else {
        setValue(value, json?.Location);
      }
      setUploadCoverImg(json?.Location);
      handleLoading(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRemoveImage = () => {
    if (keys) {
      setValue(`${final}.${index}.${keys}`, "");
    } else {
      setValue(value, "");
    }
    setUploadCoverImg("");
  };

  return (
    <>
      <Controller
        name={value}
        control={control}
        rules={rules || { required: "required" }}
        defaultValue={""}
        render={() => (
          <Dropzone
            loading={isLoading}
            onDrop={(files) => {
              handleLoading(true);
     
              uploadImage(files);
            }}
            onReject={() => setInvalid(true)}
            accept={IMAGE_MIME_TYPE}
            className="rounded-lg border-2 border-dashed border-gray-300 hover:border-primary transition-all duration-200"
            styles={{
              inner: {
                pointerEvents: "none",
                minHeight: 200,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
              },
            }}
          >
            <Group >
              {isLoading ? (
                <Loader color="primary" />
              ) : (
                <CloudUpload size={50} color={theme.colors.gray[6]} />
              )}
              <Text size="md" color="gray">
                Drag & drop an image here, or click to select
              </Text>
            </Group>
          </Dropzone>
          
        )}
      />

      {invalid && (
        <Text color="red" size="sm" mt="xs">
          Invalid image format.
        </Text>
      )}

      {errors[value] && (
        <Text color="red" size="sm" mt="xs">
          Image is required *
        </Text>
      )}

      {(getValues(value) || uploadCoverImg) && (
        <div className="relative mt-4 w-32 h-32 rounded-lg overflow-hidden shadow">
          <Image
            src={getValues(value) || uploadCoverImg }
            alt="uploaded-preview"
            layout="fill"
            objectFit="cover"
            className="cursor-pointer hover:opacity-80 transition"
            onClick={() => setOpened(true)}
          />
          <Badge
            variant="filled"
            color="red"
            className="absolute top-2 right-2 cursor-pointer"
            onClick={handleRemoveImage}
          >
            <X size={16} />
          </Badge>
        </div>
      )}

      <Modal
        opened={opened}
        onClose={() => setOpened(false)}
        centered
        size="xl"
        title="Preview"
      >
        <Image
          src={getValues(value) || uploadCoverImg}
          alt="full-preview"
          width={1024}
          height={1024}
          className="rounded-md mx-auto"
        />
      </Modal>
    </>
  );
};

export default ImageUpload;
