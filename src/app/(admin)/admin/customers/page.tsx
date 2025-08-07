'use client';

import { useEffect, useState } from 'react';
import { Table } from '@mantine/core';
import { GetRequest } from '../../../../plugins/https';
import showNotify from "../../../../utils/notify";

type User = {
  id: string;
  name: string;
  date: string;
  email: string;
};



const CustomersComponent = () => {
  const [visibleUsers, setVisibleUsers] = useState<User[]>([]);

  const getAllCustomer=async()=>{
try {
  const res = await GetRequest("/users")
  setVisibleUsers(res?.data?.data)
} catch (error:any) {
    showNotify("error",error|| error.message|| "error Found");
}
  }



  useEffect(()=>{getAllCustomer()},[])

  return (
    <>
      <h2 className="text-3xl font-bold mb-4 ml-1 font-body text-black">
        List of Users
      </h2>
      <div className="bg-white rounded-md shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-5 overflow-x-auto">
          <Table
            striped
            withColumnBorders
            verticalSpacing="md"
            horizontalSpacing="1xl"
            highlightOnHover
            className="min-w-[600px] w-full border-separate border-spacing-y-1"
          >
            <Table.Thead className="text-left">
              <Table.Tr className="border-b border-gray-700">
                <Table.Th>S.no.</Table.Th>

                <Table.Th>Email</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody className="text-left">
              {visibleUsers.map((user, index) => (
                <Table.Tr key={`${user.email}-${index}`}>
                  <Table.Td className="py-2">{index + 1}</Table.Td>
         
                  <Table.Td className="py-2">{user.email}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </div>

        {/* <div className="p-4 flex justify-center">
          <PaginationField
            data={users}
            perPage={4}
            onPageChange={(items) => setVisibleUsers(items)}
          />
        </div> */}
      </div>
    </>
  );
};

export default CustomersComponent;
