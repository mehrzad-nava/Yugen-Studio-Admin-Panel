import apiClient from "../../api/apiClient";

// ================= GET ====================

export const getDepartmentList = () => apiClient.get("/Department");

export const getDepartmentWithId = ({ Id }) =>
  apiClient.get(`/Department/${Id}`);

export const getBuildingList = () => {
  return apiClient.get("/Building");
};

// ================= POST ====================

export const addDepartment = (data) =>
  apiClient.post("/Department", data);

// ================= PUT ====================

export const updateDepartment = (data) => apiClient.put("/Department", data);
