/*
 * api.ts - small wrapper around axios to call backend endpoints.
 * Reads base URL from Vite env variable VITE_API_BASE_URL.
 */

import axios from "axios";
import type { Message } from "../types";

const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000";

const API = axios.create({
  baseURL: API_BASE,
});

export const fetchMessages = () =>
  API.get<Message[]>("/api/messages");

export const postMessage = (payload: {
  username: string;
  text?: string;
  imageUrl?: string;
}) => API.post("/api/messages", payload);

export const uploadImage = (formData: FormData) =>
  API.post<{ url: string }>("/api/upload", formData);
