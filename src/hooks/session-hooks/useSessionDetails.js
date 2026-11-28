import { useQuery } from "@tanstack/react-query";
import { getSessionDetails } from "../../core/services/session/session.service";

export const useSessionDetails = (sessionId) =>
  useQuery({
    queryKey: ["sessions", "details", sessionId],
    queryFn: () => getSessionDetails(sessionId),
    select: (response) => response.data,
  });
