import { getToken } from "@/auth/token";
import axios from "axios";

function getBaseURL() {
  // Adjust if needed for physical device (LAN IP)
  return "http://192.168.1.247:3000";
}

export const api = axios.create({
  baseURL: getBaseURL(),
  timeout: 15000,
});

api.interceptors.request.use(async (config) => {
  const token = await getToken()
  if (token) {
    config.headers = config.headers ?? {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});