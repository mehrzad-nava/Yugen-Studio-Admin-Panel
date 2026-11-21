import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllCourseAssistance = () => apiClient.get("/CourseAssistance");

export const getCourseAssistanceWithId = ({ Id }) =>
  apiClient.get(`/CourseAssistance/${Id}`);

// ================= POST ====================

export const addCourseAssistance = ({ courseId, userId }) =>
  apiClient.post("/CourseAssistance", { courseId, userId });

// ================= PUT ====================

export const updateCourseAssistanceWithId = ({ courseId, userId, id }) =>
  apiClient.put("/CourseAssistance", { courseId, userId, id });
