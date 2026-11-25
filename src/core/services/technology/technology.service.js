import apiClient from "../../api/apiClient";

export const getTechnologyList = () => {
  return apiClient.get("/Technology");
};

export const updateTechnology = (data) => {
  return apiClient.put("/Technology", data);
};

export const addTechnology = (data) => {
  return apiClient.post("/Technology", data);
};

export const addCourseTechnology = ({ courseId, data }) => {
  return apiClient.post("/Course/AddCourseTechnology", data, {
    params: {
      courseId,
    },
  });
};
