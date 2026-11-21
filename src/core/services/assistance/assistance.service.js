import apiClient from "../../api/apiClient";
// ================= GET =====================

export const getAssistanceWork = () => apiClient.get("/AssistanceWork");

// ================= POST =====================

export const createAssistanceWork = ({
  worktitle,
  workDescribe,
  assistanceId,
  workDate,
}) =>
  apiClient.post("AssistanceWork", {
    worktitle,
    workDescribe,
    assistanceId,
    workDate,
  });

// ================= PUT =====================

export const updateAssistanceWorkWithId = ({
  worktitle,
  workDescribe,
  assistanceId,
  workDate,
  id,
}) =>
  apiClient.put("AssistanceWork", {
    worktitle,
    workDescribe,
    assistanceId,
    workDate,
    id,
  });
