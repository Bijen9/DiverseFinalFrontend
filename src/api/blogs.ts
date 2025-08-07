import { GetRequest, PostRequest, DeleteRequest, PatchRequest } from "../plugins/https";

export const APIGetAllBlogs = () => GetRequest( `/blogs/all`)
export const APIGetAllBlogsPaginated = (page = 1,limit = 10) => GetRequest( `/blogs/paginated?page=${page}&limit=${limit}`)
export const APIAddBlogs = (data:any) => PostRequest('/blogs/add',data);
export const APIUpdateBlogs = (id:any,data:any) => PatchRequest(`/blogs/update/${id}`,data);
export const APIDeleteBlogs = (id:string) => DeleteRequest(`/blogs/delete/${id}`);
export const APIGetBlogsDetails = (id:any) => GetRequest(`/blogs/details/${id}`);
export const APIGetBlogDetailsBySlug = (slug:any) => GetRequest(`/blogs/details/slug/${slug}`);
