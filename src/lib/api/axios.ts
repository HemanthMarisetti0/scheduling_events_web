import axios, { AxiosRequestConfig } from "axios";

const instance = axios.create({
  baseURL: "https://scheduling-events.onrender.com",
  withCredentials: true,
});

instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) {
    config.headers?.set?.("Authorization", `Bearer ${token}`);
  }

  return config;
});

export const api = async <T>(config: AxiosRequestConfig): Promise<T> => {
  const response = await instance(config);
  return response.data;
};
