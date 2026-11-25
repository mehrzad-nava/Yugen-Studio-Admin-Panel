import { Form } from "react-hook-form";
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

export const updateCourseDetails = ({
  id,
  title,
  describe,
  miniDescribe,
  capacity,
  courseTypeId,
  sessionNumber,
  currentCoursePaymentNumber,
  tremId,
  classId,
  courseLvlId,
  teacherId,
  cost,
  uniqeUrlString,
  image,
  startTime,
  endTime,
  googleSchema,
  googleTitle,
  coursePrerequisiteId,
  shortLink,
  tumbImageAddress,
  imageAddress,
}) => {
  const formData = new FormData();

  const fields = {
    Id: id,
    Title: title,
    Describe: describe,
    MiniDescribe: miniDescribe,
    Capacity: capacity,
    CourseTypeId: courseTypeId,
    SessionNumber: sessionNumber,
    CurrentCoursePaymentNumber: currentCoursePaymentNumber,
    TremId: tremId,
    ClassId: classId,
    CourseLvlId: courseLvlId,
    TeacherId: teacherId,
    Cost: cost,
    UniqeUrlString: uniqeUrlString,
    Image: image,
    StartTime: startTime,
    EndTime: endTime,
    GoogleSchema: googleSchema,
    GoogleTitle: googleTitle,
    CoursePrerequisiteId: coursePrerequisiteId,
    ShortLink: shortLink,
    TumbImageAddress: tumbImageAddress,
    ImageAddress: imageAddress,
  };

  Object.entries(fields).forEach(([key, value]) => {
    if (value != null) {
      formData.append(key, value);
    }
  });

  return apiClient.put("/Course", formData);
};


