import apiClient from "../../api/apiClient";

export const getAdminDetails = () => {
  return apiClient.get(`/SharePanel/GetProfileInfo`);
};
