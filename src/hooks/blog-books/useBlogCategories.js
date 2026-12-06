import { useQuery } from "@tanstack/react-query";
import { getBlogCategories } from "../../core/services/blogs/blogs.service";

export const useBlogCategories = () =>
  useQuery({
    queryKey: ["blog-categories"],
    queryFn: getBlogCategories,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
  });
