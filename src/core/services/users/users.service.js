import apiClient from "../../api/apiClient";

export const getUsers = (params) => {
  return apiClient.get("/User/UserMannage", {
    params,
  });
};