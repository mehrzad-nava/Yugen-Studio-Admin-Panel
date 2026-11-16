import apiClient from "../../api/apiClient";

export const getUsers = (params) => {
  return apiClient.get("/User/UserMannage", {
    params,
  });
};

export const getUserDetails = (id) => {
  return apiClient.get(`/User/UserDetails/${id}`);
};

export const getAllCoursesReservedByUsers = () => {
  return apiClient.get("/CourseReserve");
};

