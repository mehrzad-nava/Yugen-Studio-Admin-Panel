import apiClient from "../../api/apiClient";
// ================= GET ====================

export const getAllTerms = () => apiClient.get("/Term");

export const getTermWithId = ({ Id }) => apiClient.get(`/Term/${Id}`);

// ================= POST ====================

export const addTerm = ({ termName, departmentId, startDate, endDate }) =>
  apiClient.post("/Term", { termName, departmentId, startDate, endDate });

// ================= PUT ====================

export const updateTerm = ({
  id,
  termName,
  departmentId,
  startDate,
  endDate,
  expire,
}) =>
  apiClient.put("/Term", {
    id,
    termName,
    departmentId,
    startDate,
    endDate,
    expire,
  });
