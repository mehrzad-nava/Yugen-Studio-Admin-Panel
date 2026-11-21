import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAllClassrooms = () => apiClient.get("/ClassRoom");

export const getClassroomWithId = ({ Id }) => apiClient.get(`/ClassRoom/${Id}`);

// ================= POST ====================

export const createClassroom = ({ id, classRoomName, capacity, buildingId }) =>
  apiClient.post("/ClassRoom", { id, classRoomName, capacity, buildingId });

// ================= PUT ====================

export const updateClassroomWithId = ({
  id,
  classRoomName,
  capacity,
  buildingId,
}) => apiClient.put("/ClassRoom", { id, classRoomName, capacity, buildingId });
