import { useRef, useState } from "react";
import { Type, FileText, Image, Eye } from "react-feather";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import BlogInfoStep from "../steps/step-one-blog-info/BlogInfoStep";
import BlogContentStep from "../steps/step-two-blog-content/BlogContentStep";
import BlogCoverStep from "../steps/step-three-blog-cover/BlogCoverStep";
import BlogReviewStep from "../steps/step-four-blog-review/BlogReviewStep";

import { validationSchema } from "../validationSchema";
import { createBlog } from "../../../../core/services/blogs/blogs.service";
import BuildForm from "../../../create/BuildForm";

const initialValues = {
  title: "",
  miniDescribe: "",
  newsCategoryId: "",
  isSlider: false,

  describe: "",
  googleTitle: "",
  googleDescribe: "",
  keyword: "",

  image: null,
};

const CreateBlogPage = () => {
  const [stepper, setStepper] = useState(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { mutateAsync: createNewBlog } = useMutation({
    mutationFn: createBlog,
  });

  const handleCreateBlog = async (values) => {
    try {
      const response = await createNewBlog(values);
      toast.success(response?.data?.message);
      queryClient.invalidateQueries({
        queryKey: ["list", "blogs"],
      });

      navigate("/blogs/list");
    } catch (error) {
      toast.error(error?.response?.data?.message ?? "خطا در ایجاد بلاگ");
    }
  };

  const steps = [
    {
      id: "blog-info",
      title: "اطلاعات پایه",
      subtitle: "عنوان و دسته‌بندی بلاگ",
      icon: <Type size={18} />,
      content: <BlogInfoStep onNext={() => stepper?.next()} />,
    },
    {
      id: "blog-content",
      title: "محتوای بلاگ",
      subtitle: "متن اصلی بلاگ",
      icon: <FileText size={18} />,
      content: (
        <BlogContentStep
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
        />
      ),
    },
    {
      id: "blog-cover",
      title: "کاور بلاگ",
      subtitle: "آپلود عکس بلاگ",
      icon: <Image size={18} />,
      content: (
        <BlogCoverStep
          onNext={() => stepper?.next()}
          onPrevious={() => stepper?.previous()}
        />
      ),
    },
    {
      id: "blog-review",
      title: "پیش‌نمایش",
      subtitle: "تایید نهایی اطلاعات",
      icon: <Eye size={18} />,
      content: <BlogReviewStep onPrevious={() => stepper?.previous()} />,
    },
  ];

  return (
    <BuildForm
      cancelPath="/blogs/list"
      steps={steps}
      breadCrumbsTitle="ساخت بلاگ جدید"
      breadCrumbsOrigin="مقالات"
      setStepper={setStepper}
      handleSubmit={handleCreateBlog}
      initialValues={initialValues}
      validationSchema={validationSchema}
    />
  );
};

export default CreateBlogPage;
