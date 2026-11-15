import apiClient from "../../api/apiClient";

export const loginUser = (credentials) => {
  return apiClient.post("/Sign/Login", credentials);
};

export const sendForgotPassMessage = ({ email }) => {
  return apiClient.post("/Sign/ForgetPassword", {
    email,
    baseUrl: `${window.location.origin}/auth/reset-password`,
  });
};  

export const resetPassword = ({ gmail, newPassword, resetValue }) => {
  return apiClient.post("/Sign/Reset", {
    gmail,
    newPassword,
    resetValue,
  });
};

