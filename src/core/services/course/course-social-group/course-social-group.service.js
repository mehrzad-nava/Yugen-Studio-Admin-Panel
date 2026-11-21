import apiClient from "../../../api/apiClient";
// ================= GET ====================

export const getAllCourseSocialGroups = () =>
  apiClient.get("/CourseSocialGroup");

export const getCourseSocialGroupWithId = ({ Id }) =>
  apiClient.get(`/CourseSocialGroup/${Id}`);

// ================= POST ====================

export const addCourseSocialGroup = ({ groupName, groupLink, courseId }) =>
  apiClient.post("/CourseSocialGroup", { groupName, groupLink, courseId });

// ================= PUT ====================

export const updateCourseSocialGroupWithId = ({
  groupName,
  groupLink,
  courseId,
  id,
}) =>
  apiClient.put("/CourseSocialGroup", { groupName, groupLink, courseId, id });
