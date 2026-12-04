import { useQuery } from "@tanstack/react-query";
import { getAllStudentSchedulesWithId } from "../../core/services/schedule/schedule.service";

export const useStudentSchedule = ({ startDate, endDate, studentId }) =>
  useQuery({
    queryKey: ["schedules", "student", studentId, startDate, endDate],
    queryFn: () =>
      getAllStudentSchedulesWithId({
        startDate,
        endDate,
        StudentId: studentId,
      }),
    enabled: !!startDate && !!endDate && !!studentId,
    select: (response) => response.data,
  });
