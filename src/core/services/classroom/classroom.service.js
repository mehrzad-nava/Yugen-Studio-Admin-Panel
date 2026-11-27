import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAllClassrooms = () => apiClient.get("/ClassRoom");

export const getClassroomWithId = ({ Id }) => apiClient.get(`/ClassRoom/${Id}`);

// ================= POST ====================

export const createClassroom = (data) => apiClient.post("/ClassRoom", data);

// ================= PUT ====================

export const updateClassroomWithId = (data) => apiClient.put("/ClassRoom", data);
