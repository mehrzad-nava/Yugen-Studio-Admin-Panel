import apiClient from "../../api/apiClient";

// ================= GET =====================
export const getSessionDetails = (sessionId) =>
  apiClient.get("/Session/SessionDetail", {
    params: {
      SessionId: sessionId,
    },
  });

// ================= POST =====================
export const addSessionFile = ({ sessionId, files }) => {
  const formData = new FormData();
  formData.append("SessionId", sessionId);

  files.forEach((file) => {
    formData.append("SessionFiles", file);
  });

  return apiClient.post("/Session/AddSessionFile", formData);
};

export const addSessionFileWithUrl = ({
  sessionId,
  url,
}) =>
  apiClient.post("/Session/AddSessionFileWithUrl", null, {
    params: {
      SessionId: sessionId,
      Url: url,
    },
  });

// ================= DELETE =====================
export const deleteSessionFile = (sessionFileId) =>
  apiClient.delete("/Session/DeleteSessionFile", {
    data: {
      sessionFileId,
    },
  });
