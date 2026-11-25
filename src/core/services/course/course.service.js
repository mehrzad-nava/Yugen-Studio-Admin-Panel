import apiClient from "../../api/apiClient";

// ============== GET COURSES ===============
export const getAllCourses = () => {
  return apiClient.get("/Course/CourseList");
};

export const getCourseById = (id) => {
  return apiClient.get(`/Course/${id}`);
};

// ============== COURSE RESERVES ===============
export const getCourseReserves = (courseId) => {
  return apiClient.get(`/CourseReserve/${courseId}`);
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

// ============== GET COURSE DETAILS ===============
export const courseGroup = () => {
  return apiClient.get("/CourseGroup", {
    params: {
      PageNumber: 1,
      RowsOfPage: 100,
    },
  });
};

export const getCourseGroups = (courseId, teacherId) => {
  return apiClient.get("/CourseGroup/GetCourseGroup", {
    params: {
      CourseId: courseId,
      TeacherId: teacherId,
    },
  });
};

export const addCourseGroup = (data) => {
  const formData = new FormData();
  formData.append("GroupName", data.GroupName);
  formData.append("CourseId", data.CourseId);
  formData.append("GroupCapacity", data.GroupCapacity);

  return apiClient.post("/CourseGroup", formData);
};

export const updateCourseGroup = (data) => {
  const formData = new FormData();
  formData.append("Id", data.Id);
  formData.append("GroupName", data.GroupName);
  formData.append("CourseId", data.CourseId);
  formData.append("GroupCapacity", data.GroupCapacity);

  return apiClient.put("/CourseGroup", formData);
};

export const deleteCourseGroup = (id) => {
  const formData = new FormData();
  formData.append("Id", id);

  return apiClient.delete("/CourseGroup", {
    data: formData,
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

export const getCoursePayments = (courseId) => {
  return apiClient.get("/CoursePayment", {
    params: { CourseId: courseId },
  });
};

export const getCourseUserList = (id) => {
  return apiClient.get("/CourseUser/GetCourseUserList", {
    params: {
      PageNumber: 1,
      RowsOfPage: 99999999,
      CourseId: id,
    },
  });
};

export const getCourseTypes = () => apiClient.get("/CourseType/GetCourseTypes");

export const getAllCourseLevels = () =>
  apiClient.get("/CourseLevel/GetAllCourseLevel");

export const getCourseStatuses = () => apiClient.get("/Status");

export const getAllTerms = () => apiClient.get("/Term");

// ============== CREATE AND UPDATE COURSE ===============
const courseFormData = ({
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

  return formData;
};

export const createCourse = ({ courseStatusId, ...data }) => {
  const formData = courseFormData(data);
  if (courseStatusId != null) {
    formData.append("CourseStatusId", courseStatusId);
  }

  return apiClient.post("/Course", formData);
};

export const updateCourseDetails = ({ id, ...data }) => {
  const formData = courseFormData(data);
  formData.append("Id", id);

  return apiClient.put("/Course", formData);
};

export const activeAndDeactiveCourse = (data) => {
  return apiClient.put("/Course/ActiveAndDeactiveCourse", data);
};

// ============== CREATE COURSE ==> ADD COURSE TECH ===============

export const addCourseTechnology = ({ courseId, technologyIds }) => {
  return apiClient.post(
    "/Course/AddCourseTechnology",
    technologyIds.map((techId) => ({ techId })),
    {
      params: { courseId },
    },
  );
};
