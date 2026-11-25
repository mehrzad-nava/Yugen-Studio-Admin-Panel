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
