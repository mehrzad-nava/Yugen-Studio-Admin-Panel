import apiClient from "../../api/apiClient";

export const getAllTechnologies = () =>
  apiClient.get("/Technology");