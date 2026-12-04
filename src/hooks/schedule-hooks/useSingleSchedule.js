import { useQuery } from "@tanstack/react-query";
import { getSingleSchedule } from "../../core/services/session/session.service";

export const useSingleSchedule = (scheduleId) =>
  useQuery({
    queryKey: ["schedules", "details", scheduleId],
    queryFn: () => getSingleSchedule(scheduleId),
    select: (response) => response.data,
  });