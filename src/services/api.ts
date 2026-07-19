import axios from "axios";

import { isSessionValid } from "./authGuard";
import { getToken, removeToken } from "./token";

const BASE_URL = "https://hiresense-production-f206.up.railway.app";

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/* ===========================
   REQUEST INTERCEPTOR
=========================== */

api.interceptors.request.use(
  async (config) => {
    const valid = await isSessionValid();

    if (!valid) {
      console.log("Session Expired (Request)");

      await removeToken();

      return Promise.reject(new Error("Session Expired"));
    }

    const token = await getToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* ===========================
   RESPONSE INTERCEPTOR
=========================== */

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    if (error.response?.status === 401) {
      console.log("401 Unauthorized");

      await removeToken();
    }

    return Promise.reject(error);
  }
);

export default api;
