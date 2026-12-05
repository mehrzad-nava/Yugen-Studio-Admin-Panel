import { useMutation, useQueryClient } from "@tanstack/react-query";
import BlogCategoryFormModal from "./BlogCategoryFormModal";
import { updateBlogCategory } from "../../../../../core/services/blogs/blogs.service";
import toast from "react-hot-toast";

const EditBlogCategoryModal = ({ open, toggle, category }) => {
  const queryClient = useQueryClient();

  const { mutate: editCategory, isPending } = useMutation({
    mutationFn: updateBlogCategory,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "دسته‌بندی ویرایش شد");

      await queryClient.invalidateQueries({
        queryKey: ["blog", "categories"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ویرایش دسته‌بندی ناموفق بود",
      );
    },
  });
  return (
    <BlogCategoryFormModal
      open={open}
      toggle={toggle}
      title="ویرایش دسته‌بندی"
      submitText="ذخیره تغییرات"
      initialValues={{
        id: category?.id ?? "",
        categoryName: category?.categoryName ?? "",
        googleTitle: category?.googleTitle ?? "",
        GoogleDescribe: category?.GoogleDescribe ?? "",
      }}
      onSubmit={(values) => {
        const formData = new FormData();

        formData.append("Id", values.id);
        formData.append("CategoryName", values.categoryName);
        formData.append("GoogleTitle", values.googleTitle);
        formData.append("GoogleDescribe", values.GoogleDescribe);

        editCategory(formData);
      }}
      isPending={isPending}
      isEdit
    />
  );
};

export default EditBlogCategoryModal;
