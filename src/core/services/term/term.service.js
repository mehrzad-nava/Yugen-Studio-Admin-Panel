import apiClient from "../../api/apiClient";
// ================= GET ====================

export const getAllTerms = () => apiClient.get("/Term");

export const getTermWithId = ({ Id }) => apiClient.get(`/Term/${Id}`);

// ================= POST ====================

export const addTerm = (data) => apiClient.post("/Term", data);

export const addTermCloseDate = (data) =>
  apiClient.post("/Term/AddTermCloseDate", data);

// ================= PUT ====================

export const updateTerm = (data) => apiClient.put("/Term", data);

export const updateTermCloseDate = (data) =>
  apiClient.put("/Term/UpdateTermCloseDate", data);
