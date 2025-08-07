'use client'
import React from 'react';
import { Plus, FileText, Table } from 'lucide-react';
import { useRouter } from 'next/navigation';
import TableContent from '../../../../components/Table';
import PaginationField from '../../../../components/pagination';

const BlogsComponent = () => {
  const router = useRouter()
  const handleCreateBlogsButton=() => {
    router.push('/admin/blogs/create-new-blogs')
  }
  
  return (
    <>
      <div className='flex flex-col gap-y-10'>

      <h1 className='text-3xl font-bold font-body text-black'>Blogs</h1>
      <div >

      {/* <div className="flex justify-between items-center mb-8">
        <h1 className="md:text-2xl text-xl font-bold font-body text-black">List of Blogs</h1>
        <button className="whitespace-nowrap bg-white text-black px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors flex items-center  md:font-medium shadow-sm"
        onClick={handleCreateBlogsButton}>
          <Plus size={20} className="mr-2" />
          Add Blog
        </button>    
      </div> */}

      {/* Content */}
      {/* <div className="bg-white rounded-lg shadow-sm p-8 overflow-auto">
       <TableContent/>

      </div>
       */}
      </div>
      </div>
    </>
  );
};

export default BlogsComponent;

