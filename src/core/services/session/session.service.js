import apiClient from "../../api/apiClient";

// ================= GET =====================
export const getSessionDetails = (sessionId) =>
  apiClient.get("/Session/SessionDetail", {
    params: {
      SessionId: sessionId,
    },
  });

export const getSessionHomework = (sessionId) =>
  apiClient.get("/Session/GetSessionHomeWork", {
    params: {
      SessionId: sessionId,
    },
  });

export const getSingleSchedule = (scheduleId) =>
  apiClient.get(`/Schedual/GetStudentScheduals/${scheduleId}`);

// ================= POST =====================
export const addSessionFile = ({ sessionId, files }) => {
  const formData = new FormData();
  formData.append("SessionId", sessionId);

  files.forEach((file) => {
    formData.append("SessionFiles", file);
  });

  return apiClient.post("/Session/AddSessionFile", formData);
};

export const addSessionFileWithUrl = ({ sessionId, url }) =>
  apiClient.post("/Session/AddSessionFileWithUrl", null, {
    params: {
      SessionId: sessionId,
      Url: url,
    },
  });

export const addSessionHomework = ({ sessionId, hwTitle, hwDescribe }) =>
  apiClient.post("/Session/AddSessionHomeWork", {
    sessionId,
    hwTitle,
    hwDescribe,
  });

// ================= DELETE =====================
export const deleteSessionFile = (sessionFileId) =>
  apiClient.delete("/Session/DeleteSessionFile", {
    data: {
      sessionFileId,
    },
  });
