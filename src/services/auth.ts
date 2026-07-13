import api from "./api";

export const registerUser = (userData: {
  full_name: string;
  email: string;
  password: string;
}) => {
  return api.post("/auth/register", userData);
};

export const loginUser = (userData: {
  email: string;
  password: string;
}) => {
  return api.post("/auth/login", userData);
};