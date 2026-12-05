import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAssistanceWork = () => apiClient.get("/AssistanceWork");

export const getAssistanceWorkWithId = (id) =>
  apiClient.get(`/AssistanceWork/${id}`);

// ================= POST =====================

export const createAssistanceWork = (data) =>
  apiClient.post("/AssistanceWork", data);

// ================= PUT =====================

export const updateAssistanceWorkWithId = (data) =>
  apiClient.put("/AssistanceWork", data);
