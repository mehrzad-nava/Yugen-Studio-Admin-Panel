import { useQuery } from "@tanstack/react-query";
import { getAllCourseLevels } from "../../core/services/course/course.service";

export const useCourseLevels = () =>
  useQuery({
    queryKey: ["course-levels"],
    queryFn: getAllCourseLevels,
    select: (response) => response.data,
  });
