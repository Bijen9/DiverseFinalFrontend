import { GetRequest } from "../plugins/https";

export const APIGetAllCategory = () => GetRequest( `/categories`)
export const APIGetAllActiveEventCategory = () => GetRequest( `/categories/active/all/event`)
