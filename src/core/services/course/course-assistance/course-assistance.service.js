import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllCourseAssistance = () => apiClient.get("/CourseAssistance");

export const getCourseAssistanceWithId = (id) =>
  apiClient.get(`/CourseAssistance/${id}`);

// ================= POST ====================

export const addCourseAssistance = (data) =>
  apiClient.post("/CourseAssistance", data);

// ================= PUT ====================

export const updateCourseAssistanceWithId = (data) =>
  apiClient.put("/CourseAssistance", data);
