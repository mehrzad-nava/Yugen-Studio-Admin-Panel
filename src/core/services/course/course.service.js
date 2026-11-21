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

export const courseList = ({ PageNumber, RowsOfPage }) => {
  return apiClient.get("Course/CourseList", {
    params: {
      RowsOfPage,
      PageNumber,
    },
  });
};

export const getCourseById = (id) => {
  return apiClient.get(`/Course/${id}`);
};

export const getCourseReserves = (courseId) => {
  return apiClient.get(`/CourseReserve/${courseId}`);
};

export const getCoursePayments = (courseId) => {
  return apiClient.get("/CoursePayment", {
    params: { CourseId: courseId },
  });
};
