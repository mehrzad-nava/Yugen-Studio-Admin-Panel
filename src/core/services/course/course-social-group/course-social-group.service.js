import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllCourseSocialGroups = () =>
  apiClient.get("/CourseSocialGroup");

export const getCourseSocialGroupWithId = (Id) =>
  apiClient.get(`/CourseSocialGroup/${Id}`);

// ================= POST ====================

export const addCourseSocialGroup = (data) =>
  apiClient.post("/CourseSocialGroup", data);

// ================= PUT ====================

export const updateCourseSocialGroupWithId = (data) =>
  apiClient.put("/CourseSocialGroup", data);
