"use client";

import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import {
  Box,
  Select,
  TextInput,
  Button,
  Text,
  Card,
  Image,
  Group,
  Rating,
  Stack,
  SimpleGrid,
} from "@mantine/core";
import ImageUpload from "../../../../../components/image-upload/ImageUpload";

type FormValues = {
  event: string;
  blog_image: File | null;
  youtubeLink: string;
};

const PastEvents = () => {
  const {
    control,
    handleSubmit,
    setValue,
    getValues,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      event: "",
      blog_image: null,
      youtubeLink: "",
    },
  });

  const [loading, setLoading] = useState(false);

  const onSubmit = (data: FormValues) => {
  };

  const reviewData = [
    {
      id: 1,
      name: "Rahul Yadav",
      rating: 5,
      text: "Whether you're a seasoned trekker or a first-time camper, this experience is designed to connect you back to the roots wild, free, and grounded. A weekend of camping, hiking, and kayaking at the beautiful Crystal Lake. Perfect for beginners and families. Experience the thrill of white water rafting during the spring melt. Includes riverside camping and evening bonfires. Challenge yourself with a guided climb of Eagle Peak. For experienced hikers with moderate climbing skills.",
    },
    {
      id: 2,
      name: "Rahul Yadav",
      rating: 5,
      text: "Whether you're a seasoned trekker or a first-time camper, this experience is designed to connect you back to the roots wild, free, and grounded. A weekend of camping, hiking, and kayaking at the beautiful Crystal Lake. Perfect for beginners and families. Experience the thrill of white water rafting during the spring melt. Includes riverside camping and evening bonfires. Challenge yourself with a guided climb of Eagle Peak. For experienced hikers with moderate climbing skills.",
    },
  ];

  return (
    <Box m="md">
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack gap="md">
          {/* Event Select */}
          <Controller
            name="event"
            control={control}
            rules={{ required: "Event is required" }}
            render={({ field, fieldState }) => (
              <>
                <Select
                  label="Select from event list"
                  placeholder="Pick an event"
                  data={[
                    {
                      value: "Bartika Eam Rai 2025 Tour",
                      label: "Bartika Eam Rai 2025 Tour",
                    },
                  ]}
                  value={field.value}
                  onChange={field.onChange}
                />
                {fieldState.error && (
                  <Text size="xs" color="red">
                    {fieldState.error.message}
                  </Text>
                )}
              </>
            )}
          />

          {/* Image Upload */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Add Image
            </label>
            <ImageUpload
              control={control}
              setValue={setValue}
              getValues={getValues}
              errors={errors}
              handleLoading={setLoading}
              value={"blog_image"}
            />
          </div>

          {/* Manage Reviews */}
          <Text fw={600}>Manage Reviews</Text>
          <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
            {reviewData.map((review) => (
              <Card key={review.id} withBorder padding="md" radius="md">
                <Stack gap="sm">
                  <Group align="flex-start">
                    <Image
                      src="https://via.placeholder.com/50"
                      alt={review.name}
                      radius="xl"
                      width={50}
                      height={24}
                    />
                    <Stack gap={2}>
                      <Text fw={500}>{review.name}</Text>
                      <Rating value={review.rating} readOnly />
                    </Stack>
                  </Group>
                  <Text size="sm" color="dimmed" lineClamp={4}>
                    {review.text}
                  </Text>
                  <Group justify="space-between">
                    <Button variant="outline" color="red" size="xs">
                      Decline
                    </Button>
                    <Button type="button" color="green" size="xs">
                      Add to This Event
                    </Button>
                  </Group>
                </Stack>
              </Card>
            ))}
          </SimpleGrid>

          {/* YouTube Link */}
          <Controller
            name="youtubeLink"
            control={control}
            render={({ field }) => (
              <TextInput
                label="YouTube video link"
                placeholder="Enter YouTube link"
                {...field}
              />
            )}
          />
         
       <Button type="submit" color="green" loading={loading} style={{ width: '10rem' }}>
  Post
</Button>

       
        </Stack>
      </form>
    </Box>
  );
};

export default PastEvents;
