"use client";
import { useEffect, useMemo, useState } from "react";
import { Pagination } from "@mantine/core";
import { ChevronLeft, ChevronRight } from "lucide-react";

type PaginationFieldProps<T> = {
  data: T[];
  perPage: number;
  onPageChange: (items: T[]) => void;
};

function chunk<T>(array: T[], size: number): T[][] {
  if (!array.length) return [];
  const result: T[][] = [];
  for (let i = 0; i < array.length; i += size) {
    result.push(array.slice(i, i + size));
  }
  return result;
}

function PaginationField<T>({
  data,
  perPage,
  onPageChange,
}: PaginationFieldProps<T>) {
  const [activePage, setActivePage] = useState(1);

  // Chunk the data once unless data/perPage changes
  const chunked = useMemo(() => chunk(data, perPage), [data, perPage]);

  // Update visible items when activePage or chunked changes
  useEffect(() => {
    onPageChange(chunked[activePage - 1] || []);
  }, [activePage, chunked]);

  const handleChange = (page: number) => {
    setActivePage(page);
  };

  return (
    <div className="flex justify-center mt-6">
      <Pagination
        total={chunked.length}
        value={activePage}
        onChange={handleChange}
        radius="md"
        size="sm"
        previousIcon={() => (
          <ChevronLeft className="w-4 h-4 text-gray-600" strokeWidth={2} />
        )}
        nextIcon={() => (
          <ChevronRight className="w-4 h-4 text-gray-600" strokeWidth={2} />
        )}
        classNames={{
          control: `
            inline-flex items-center justify-center
            w-9 h-9 mx-1 text-sm font-medium border border-gray-300 rounded 
            hover:bg-gray-100 transition-colors
            data-[active=true]:bg-blue-500 
            data-[active=true]:text-white 
            data-[active=true]:border-blue-500
            data-[disabled=true]:opacity-40 
            data-[disabled=true]:cursor-not-allowed
          `,
        }}
      />
    </div>
  );
}

export default PaginationField;
