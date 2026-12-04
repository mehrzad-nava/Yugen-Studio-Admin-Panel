import { useQuery } from "@tanstack/react-query";
import { getSessionHomework } from "../../core/services/session/session.service";

export const useSessionHomework = (sessionId) =>
  useQuery({
    queryKey: ["sessions", "homework", sessionId],
    queryFn: () => getSessionHomework(sessionId),
    select: (response) => response.data,
  });
