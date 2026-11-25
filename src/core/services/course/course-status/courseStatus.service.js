import apiClient from "../../../api/apiClient";

export const getCourseStatuses = () => {
  return apiClient.get("/Status");
};

export const updateCourseStatus = (data) => {
  return apiClient.put("/Status", data);
};

export const addCourseStatus = (data) => {
  return apiClient.post("/Status", data);
};

export const updateCourseDetailStatus = ({ CourseId, StatusId }) => {
  const formData = new FormData();
  formData.append("CourseId", CourseId);
  formData.append("StatusId", StatusId);

  return apiClient.put("/Course/UpdateCourseStatus", formData);
};
