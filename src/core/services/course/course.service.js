import apiClient from "../../api/apiClient";

export const getAllCourses = () => {
  return apiClient.get("/Course/CourseList");
};
