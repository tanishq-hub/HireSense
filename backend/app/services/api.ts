import axios from 'axios';

const api = axios.create({
  baseURL: "http://192.168.0.107:8000",
});

export const registerUser = async (data: any) => {
  return await api.post('/auth/register', data);
};

export default api;