import { useMutation } from "@tanstack/react-query";
import { updateCourseDetails } from "../../core/services/course/course.service";
import toast from "react-hot-toast";

export const useEditCourse = () => {
  return useMutation({
    mutationFn: updateCourseDetails,
    onSuccess: (response) => toast.success(response?.data?.message),
    onError: (response) => toast.error(response?.data?.message),
  });
};
