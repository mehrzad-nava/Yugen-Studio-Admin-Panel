import { useQuery } from "@tanstack/react-query";
import { useSelector } from "react-redux";
import { getUserDetails } from "../core/services/user/user.service";

export const useUserDetails = () => {
  const isLoggedIn = useSelector((state) => !!state.auth.token);

  return useQuery({
    queryKey: ["user", "details"],
    queryFn: getUserDetails,
    select: (response) => response.data,
    enabled: isLoggedIn,
    staleTime: 1000 * 60 * 20,
    gcTime: 1000 * 60 * 25,
  });
};
