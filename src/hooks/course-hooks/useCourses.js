import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAllCourses } from "../../core/services/course/course.service";

export const useCourses = () => {
  return useQuery({
    queryKey: ["courses"],
    queryFn: getAllCourses,
    placeholderData: keepPreviousData,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 15,
  });
};
