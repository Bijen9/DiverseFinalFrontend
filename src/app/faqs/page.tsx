"use client";

import {
  Container,
  Text,
  Button,
  Stack,
  Paper,
  SimpleGrid,
  Pagination,
} from "@mantine/core";
import { useEffect, useState } from "react";
import { GetRequest } from "../../plugins/https";

export default function FAQSection() {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const limit = 6; // FAQs per page
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const fetchFaqs = async () => {
      setLoading(true);
      try {
        const res = await GetRequest(`/faqs?page=${page}&limit=${limit}`);
        setFaqs(res?.data?.data || []);
        setTotalPages(res?.data?.totalPages || 1);
      } catch (error) {
        console.error("Failed to fetch FAQs:", error);
        setFaqs([]);
      } finally {
        setLoading(false);
      }
    };

    fetchFaqs();
  }, [page]);

  return (
    <Container
      size="2xl"
      className="bg-gray-100 min-h-screen flex flex-col mt-[6rem]"
    >
      <Stack gap="xl" align="center" w="100%">
        <h1 className="text-4xl font-bold font-body pt-4">Frequently Asked Questions</h1>

        {loading ? (
          <Text size="lg" className="text-center text-gray-500 py-12">
            Loading FAQs...
          </Text>
        ) : faqs.length === 0 ? (
          <Text size="lg" className="text-center text-gray-500 py-12">
            No FAQs available.
          </Text>
        ) : (
          <SimpleGrid cols={{ base: 1, md: 2 }} spacing="md" w="100%" maw={1000}>
            {faqs.map((faq, index) => (
              <Paper
                key={faq.id ?? index}
                p="md"
                shadow="xs"
                radius="md"
                withBorder
                className="bg-white"
              >
                <Text fw={600} size="lg" mb={4}>
                  Q. {faq.question}
                </Text>
                <Text size="lg" dangerouslySetInnerHTML={{ __html: faq.answer }} />
              </Paper>
            ))}
          </SimpleGrid>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <Pagination
            total={totalPages}
            value={page}
            onChange={setPage}
            size="md"
            className="mt-8"
            styles={{
              control: {
                fontWeight: 600,
              },
            }}
          />
        )}
      </Stack>
    </Container>
  );
}
