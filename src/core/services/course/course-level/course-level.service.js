import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllCourseLevels = () =>
  apiClient.get("/CourseLevel/GetAllCourseLevel");

// ================= POST ====================

export const createCourseLevel = ({ id, levelName }) =>
  apiClient.post("/CourseLevel", { id, levelName });
