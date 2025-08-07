"use client"
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { auth } from "../config/firebase";
import { setCookie } from "cookies-next";
import showNotify from "../utils/notify";
import axios from "../config/axios";
import { deleteCookie } from "cookies-next/client";




const provider = new GoogleAuthProvider();


  export const GoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const idToken = await result.user.getIdToken();

      const data: any = await axios.post(`/auth/verify/google`, {
        id_token: idToken,
      });
      if (data?.status !== "INACTIVE") {
        setCookie("token", data?.data?.token);
        setCookie("role", data?.data?.role);
        
        const user = {
                    role: data?.data?.role || "USER",
                };

        setCookie("user", JSON.stringify(user));


        setCookie("username", data?.data?.username || "");
        setCookie("picture", data?.data?.picture || "");
        setCookie("user_id", data?.data?.id || "");
        showNotify("success", data?.data?.message || "Logged in successfully");
        window.location.reload();
      } else {
        showNotify("error", "Your account is not authorized to login");
      }
    } catch (e: any) {
      showNotify("error", e?.message || "Login failed");
    } finally {
    }
  };


