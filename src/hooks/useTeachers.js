import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getAllTeachers } from "../core/services/teachers/teachers.service";

export const useTeachers = () => {
  return useQuery({
    queryKey: ["teachers"],
    queryFn: getAllTeachers,
    placeholderData: keepPreviousData,
    select: (response) => response.data,
  });
};
