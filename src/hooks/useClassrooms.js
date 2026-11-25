import { useQuery } from "@tanstack/react-query";
import { getAllClassrooms } from "../core/services/classroom/classroom.service";

export const useClassrooms = () =>
  useQuery({
    queryKey: ["classrooms"],
    queryFn: getAllClassrooms,
    select: (response) => response.data,
  });