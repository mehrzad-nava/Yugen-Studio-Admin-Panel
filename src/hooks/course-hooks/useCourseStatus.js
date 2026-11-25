import { useQuery } from "@tanstack/react-query";
import { getCourseStatuses } from "../../core/services/course/course.service";

export const useCourseStatus = () =>
  useQuery({
    queryKey: ["course-statuses"],
    queryFn: getCourseStatuses,
    select: (response) => response.data,
  });
