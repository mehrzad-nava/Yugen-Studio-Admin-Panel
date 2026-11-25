import { useQuery } from "@tanstack/react-query";
import { getAllTerms } from "../core/services/term/term.service";

export const useTerms = () =>
  useQuery({
    queryKey: ["terms"],
    queryFn: getAllTerms,
    select: (response) => response.data,
  });