import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAllBuildings = () => apiClient.get("/Building");

export const getBuildingWithId = ({ Id }) => apiClient.get(`/Building/${Id}`);

// ================= POST =====================

export const createBuilding = ({
  id,
  buildingName,
  floor,
  latitude,
  longitude,
}) =>
  apiClient.post("/Building", { id, buildingName, floor, latitude, longitude });

// ================= PUT =====================

export const updateBuildingWithId = ({
  id,
  buildingName,
  floor,
  latitude,
  longitude,
  active,
}) =>
  apiClient.put("/Building", {
    id,
    buildingName,
    floor,
    latitude,
    longitude,
    active,
  });

export const changeBuildingActiveState = ({ active, id }) =>
  apiClient.put("/Building", { active, id });
