import apiClient from "../../api/apiClient";

export const getDashboardData = () => {
  return apiClient.get("/Report/DashboardReport");
};

export const getTechnologyReport = () => {
  return apiClient.get("/Report/DashboardTechnologyReport");
};
