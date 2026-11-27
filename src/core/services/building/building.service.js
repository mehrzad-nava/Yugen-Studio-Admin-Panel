import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAllBuildings = () => apiClient.get("/Building");

export const getBuildingWithId = (id) => apiClient.get(`/Building/${id}`);

// ================= POST =====================

export const createBuilding = (data) => apiClient.post("/Building", data);

// ================= PUT =====================

export const updateBuildingWithId = (data) => apiClient.put("/Building", data);

export const changeBuildingActiveState = (data) =>
  apiClient.put("/Building/Active", data);
