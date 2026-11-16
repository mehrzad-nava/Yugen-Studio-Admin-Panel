import apiClient from "../../api/apiClient";

export const getAllTeachers = () => {
  return apiClient.get("/Home/GetTeachers");
};
