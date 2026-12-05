import apiClient from "../../api/apiClient";

// ================= GET ====================

export const getAllTickets = (params) =>
  apiClient.get("/ticket/AllTickets", { params });

export const getMyTickets = (params) =>
  apiClient.get("/ticket/AllTicketsMine", { params });

export const getNotAcceptedTickets = (params) =>
  apiClient.get("/ticket/AllTicketsNotAccepted", { params });

export const getTicketMessages = (id) =>
  apiClient.get(`/ticket/message/chatDetailUser/${id}`);

// ================= POST ====================

export const sendTicketMessage = (data) =>
  apiClient.post("/ticket/message/sendSupport", data);

// ================= PATCH ====================

export const acceptTicket = (id) =>
  apiClient.patch(`/ticket/acceptTicket/${id}`);
