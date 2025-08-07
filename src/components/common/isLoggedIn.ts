import { getCookie } from "cookies-next";

export const isLoggedIn = (): boolean => {
  const token = getCookie("token");
  return !!token;
};