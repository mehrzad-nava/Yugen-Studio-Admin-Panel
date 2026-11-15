import apiClient from "../../api/apiClient";

export const getUserDetails = () => {
  return apiClient.get(`/SharePanel/GetProfileInfo`);
};
