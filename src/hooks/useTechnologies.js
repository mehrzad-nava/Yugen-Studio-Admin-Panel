import { useQuery } from "@tanstack/react-query";
import { getAllTechnologies } from "../core/services/technologies/tech.service";

export const useTechnologies = () =>
  useQuery({
    queryKey: ["technologies"],
    queryFn: getAllTechnologies,
    select: (response) => response.data,
  });
