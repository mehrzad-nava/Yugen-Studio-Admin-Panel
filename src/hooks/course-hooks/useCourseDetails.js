import { useQuery } from "@tanstack/react-query";
import { getCourseById } from "../../core/services/course/course.service";

export const useCourseDetails = (courseId) =>
  useQuery({
    queryKey: ["course", "details", courseId],
    queryFn: () => getCourseById(courseId),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });
