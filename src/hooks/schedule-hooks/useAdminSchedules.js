import { useQuery } from "@tanstack/react-query";
import { getAllSchedules } from "../../core/services/schedule/schedule.service";

export const useAdminSchedules = ({ startDate, endDate, courseId }) =>
  useQuery({
    queryKey: ["schedules", "admin", startDate, endDate, courseId],
    queryFn: () =>
      getAllSchedules({
        startDate,
        endDate,
        courseId,
      }),
    enabled: !!startDate && !!endDate && !!courseId,
    select: (response) => response.data,
  });
