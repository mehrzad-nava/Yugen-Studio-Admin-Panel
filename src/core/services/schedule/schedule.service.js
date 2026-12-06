import apiClient from "../../api/apiClient";
// ================= GET =====================

// for Admin access
export const getAllSchedules = ({ startDate, endDate, courseId }) =>
  apiClient.get("/Schedual/GetAdminScheduals", {
    params: { startDate, endDate, courseId },
  });

// for Teacher access
export const getAllTeacherSchedules = ({ startDate, endDate }) =>
  apiClient.get("/Schedual/GetTeacherScheduals", {
    params: { startDate, endDate },
  });

// for Admin and Teacher access
export const getAllStudentSchedulesWithId = ({
  startDate,
  endDate,
  StudentId,
}) =>
  apiClient.get("/Schedual/GetStudentScheduals", {
    params: { startDate, endDate, StudentId },
  });

// ================= POST =====================

export const addSchedule = ({
  courseGroupId,
  startDate,
  startTime,
  endTime,
  weekNumber,
  rowEffect,
  currentCurseId,
}) =>
  apiClient.post(
    "/Schedual/AddSchedualSingle",
    {
      courseGroupId,
      startDate,
      startTime,
      endTime,
      weekNumber,
      rowEffect,
    },
    { params: { currentCurseId } },
  );

// ================= PUT =====================

export const updateScheduleStatus = ({ active, id }) =>
  apiClient.put("/Schedual/LockToRiase", { active, id });
