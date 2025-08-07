import { GetRequest, PostRequest, DeleteRequest, PatchRequest } from "../plugins/https";

export const APICreatePaymentIntent = (data:any,id:any) => PostRequest(`/stripe/create/${id}`,data);
