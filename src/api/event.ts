import { DeleteRequest, GetRequest, PatchRequest, PostRequest } from "../plugins/https";

export const APIAddEvents = (data:any) => PostRequest("/events", data )
export const APIGetEvents = (page:any, limit:any) =>
  GetRequest(`/events?limit=${limit}&page=${page}`);
export const APIGetEvents2 = (page = 1, limit = 4) =>
  GetRequest(`/events/active?limit=${limit}&page=${page}`);

export const APIGetSingleEvent = (id:any) => GetRequest(`events/details/${id}`)
export const APIUpdateEvent = (id:any,data:any) => PatchRequest(`events/${id}`,data)



export const APIAddToCart = (data:any) => PostRequest("/carts/create", data )
export const APIClearCart = (id:any) => DeleteRequest(`/carts/clear-cart/${id}`)

export const APIDeleteFromCart = (id:any) => DeleteRequest(`/carts/delete/${id}` )

export const APIGetPastEvents = (page = 1, limit = 10) =>
  GetRequest(`/events/past?limit=${limit}&page=${page}`);
export const APIBulkUploadImages = (id:any,data:any) => PostRequest(`/gallery/add-bulk-events-gallery/${id}`,data)
export const APIToggleGalleryActiveStatus = (id:any) => GetRequest(`/gallery/${id}/status`)
export const APIDeteteGallery = (id:any) => DeleteRequest(`/gallery/${id}`)
export const APIAddVideoInEvent = (id:any,data:any) => PostRequest(`gallery/add-event-video/${id}`,data)


export const APIUpdateOrderStatus = (id:any,status:any) => PatchRequest(`/payments/${id}/status`,status )



