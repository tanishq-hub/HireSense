import axios from "axios";
import { getToken } from "./token";

const API_URL = "http://192.168.0.102:8000";

export const getProfile = async () => {
  const token = await getToken();

  return axios.get(`${API_URL}/user/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};