import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
});

export const listAssignments = () => API.get("/assignments");
export const getAssignment = (id) => API.get(`/assignments/${id}`);
export const executeQuery = (data) => API.post("/execute", data);
export const getHint = (data) => API.post("/hints", data);
