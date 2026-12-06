import { useQuery } from "@tanstack/react-query";
import { getBlogById } from "../../core/services/blogs/blogs.service";

export const useBlogDetails = (id) =>
  useQuery({
    queryKey: ["blog", "details", id],
    queryFn: () => getBlogById(id),
    select: (response) => response.data.detailsNewsDto,
    staleTime: 1000 * 60 * 10,
  });
