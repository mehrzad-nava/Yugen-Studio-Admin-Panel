import apiClient from "../../api/apiClient";

export const getAllCourses = () => {
  return apiClient.get("/Course/CourseList");
};

export const sendReserveToCourse = ({ courseId, courseGroupId, studentId }) => {
  return apiClient.post("/CourseReserve/SendReserveToCourse", {
    courseId,
    courseGroupId,
    studentId,
  });
};

export const deleteCourseReserve = (id) => {
  return apiClient.delete("/CourseReserve", {
    data: {
      id,
    },
  });
};

export const courseGroup = () => {
  return apiClient.get("/CourseGroup", {
    params: {
      PageNumber: 1,
      RowsOfPage: 100,
    },
  });
};
