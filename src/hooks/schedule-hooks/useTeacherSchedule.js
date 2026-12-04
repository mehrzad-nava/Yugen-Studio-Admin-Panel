import { useQuery } from "@tanstack/react-query";
import { getAllTeacherSchedules } from "../../core/services/schedule/schedule.service";

export const useTeacherSchedule = ({ startDate, endDate }) =>
  useQuery({
    queryKey: ["schedules", "teacher", startDate, endDate],
    queryFn: () =>
      getAllTeacherSchedules({
        startDate,
        endDate,
      }),
    select: (response) => response.data,
  });
