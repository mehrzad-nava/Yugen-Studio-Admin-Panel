import { useMutation, useQueryClient } from "@tanstack/react-query";
import BlogCategoryFormModal from "./BlogCategoryFormModal";
import { createBlogCategory } from "../../../../../core/services/blogs/blogs.service";
import toast from "react-hot-toast";

const AddBlogCategoryModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();

  const { mutate: addCategory, isPending } = useMutation({
    mutationFn: createBlogCategory,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "دسته‌بندی اضافه شد");
      await queryClient.invalidateQueries({
        queryKey: ["blog", "categories"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن دسته‌بندی ناموفق بود",
      );
    },
  });

  return (
    <BlogCategoryFormModal
      open={open}
      toggle={toggle}
      title="افزودن دسته‌بندی"
      submitText="افزودن"
      initialValues={{
        categoryName: "",
        googleTitle: "",
        GoogleDescribe: "",
      }}
      onSubmit={(values) => {
        const formData = new FormData();

        formData.append("CategoryName", values.categoryName);
        formData.append("GoogleTitle", values.googleTitle);
        formData.append("GoogleDescribe", values.GoogleDescribe);

        addCategory(formData);
      }}
      isPending={isPending}
    />
  );
};

export default AddBlogCategoryModal;
