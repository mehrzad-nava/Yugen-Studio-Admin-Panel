import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllDepartments = () => apiClient.get("/Department");

export const getDepartmentWithId = ({ Id }) =>
  apiClient.get(`/Department/${Id}`);

// ================= POST ====================

export const addDepartment = ({ id, depName, buildingId }) =>
  apiClient.post("/Department", { id, depName, buildingId });

// ================= PUT ====================

export const updateDepartment = ({ id, depName, buildingId }) =>
  apiClient.put("/Department", { id, depName, buildingId });
