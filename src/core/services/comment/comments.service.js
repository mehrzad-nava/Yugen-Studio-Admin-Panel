import apiClient from "../../api/apiClient";

export const acceptCourseComment = (id) => {
  return apiClient.post("/Course/AcceptCourseComment", null, {
    params: {
      CommentCourseId: id,
    },
  });
};

export const deleteCourseComment = (id) => {
  return apiClient.delete("/Course/DeleteCourseComment", {
    params: {
      CourseCommandId: id,
    },
  });
};

export const getCourseCommnets = (id) => {
  return apiClient.get(`/Course/GetCourseCommnets/${id}`);
};
