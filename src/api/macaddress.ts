import { PostRequest } from "../plugins/https";

export const APIGenerateMacaddress = (data: object) => {
  return PostRequest("/macaddress/create", data, {});
};
