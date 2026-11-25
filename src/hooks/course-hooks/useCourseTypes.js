import { useQuery } from "@tanstack/react-query";
import { getCourseTypes } from "../../core/services/course/course.service";

export const useCourseTypes = () =>
  useQuery({
    queryKey: ["course-types"],
    queryFn: getCourseTypes,
    select: (response) => response.data,
  });
