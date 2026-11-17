import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { getUsers } from "../core/services/users/users.service";

export const useUsers = (params) => {
  return useQuery({
    queryKey: ["users", params],
    queryFn:()=> getUsers(params),
    placeholderData: keepPreviousData,
    select: (response) => response.data,
  });
};
