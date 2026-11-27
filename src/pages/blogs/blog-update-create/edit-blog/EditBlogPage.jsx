import { useState } from "react";
import { Type, FileText, Image, Eye } from "react-feather";
import { useNavigate, useParams } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Spinner } from "reactstrap";
import toast from "react-hot-toast";

import BlogInfoStep from "../steps/step-one-blog-info/BlogInfoStep";
import BlogContentStep from "../steps/step-two-blog-content/BlogContentStep";
import BlogCoverStep from "../steps/step-three-blog-cover/BlogCoverStep";
import BlogReviewStep from "../steps/step-four-blog-review/BlogReviewStep";

import { editValidationSchema } from "../validationSchema";
import { updateBlog } from "../../../../core/services/blogs/blogs.service";
import BuildForm from "../../../create/BuildForm";
import { useBlogDetails } from "../../../../hooks/blog-books/useBlogDetails";

const EditBlogPage = () => {
  const { id } = useParams();
  const [stepper, setStepper] = useState(null);

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const { data: blogDetails, isPending, isError } = useBlogDetails(id);

  const { mutateAsync: editBlog } = useMutation({
    mutationFn: updateBlog,
  });

  const initialValues = {
    title: blogDetails?.title ?? "",
    miniDescribe: blogDetails?.miniDescribe ?? "",
    newsCategoryId: blogDetails?.newsCatregoryId ?? "",
    isSlider: blogDetails?.isSlider ?? false,
    slideNumber: blogDetails?.slideNumber ?? "",

    describe: blogDetails?.describe ?? "",
    googleTitle: blogDetails?.googleTitle ?? "",
    googleDescribe: blogDetails?.googleDescribe ?? "",
    keyword: blogDetails?.keyword ?? "",

    image: null,
  };

  console.log(blogDetails);

  const imageUrl =
    blogDetails?.currentImageAddress || blogDetails?.currentImageAddressTumb;

  const handleEditBlog = async (values) => {
    try {
      const blogData = {
        ...values,
        id,
        slideNumber: blogDetails?.slideNumber,
        currentImageAddress: blogDetails?.currentImageAddress,
        currentImageAddressTumb: blogDetails?.currentImageAddressTumb,
      };

      const response = await editBlog(blogData);

      toast.success(response?.data?.message ?? "بلاگ با موفقیت ویرایش شد");

      queryClient.invalidateQueries({
        queryKey: ["list", "blogs"],
      });

      queryClient.invalidateQueries({
        queryKey: ["blog", "details", id],
      });

      navigate("/blogs/list");
    } catch (error) {
      toast.error(error?.response?.data?.message ?? "خطا در ویرایش بلاگ");
    }
  };

  const steps = [
    {
      id: "blog-info",
      title: "اطلاعات پایه",
      subtitle: "عنوان و دسته‌بندی بلاگ",
      icon: <Type size={18} />,
      content: <BlogInfoStep onNext={() => stepper?.next()} isEdit={true} />,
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
          imageUrl={imageUrl}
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
      content: (
        <BlogReviewStep
          isEdit
          imageUrl={imageUrl}
          onPrevious={() => stepper?.previous()}
        />
      ),
    },
  ];

  if (isPending) {
    return (
      <div
        className="d-flex align-items-center justify-content-center"
        style={{ height: 400 }}
      >
        <Spinner color="primary" />
      </div>
    );
  }

  if (isError || !blogDetails) {
    return <p>خطا در دریافت اطلاعات بلاگ</p>;
  }

  return (
    <BuildForm
      cancelPath="/blogs/list"
      steps={steps}
      breadCrumbsTitle="ویرایش بلاگ"
      breadCrumbsOrigin="بلاگ‌ها"
      setStepper={setStepper}
      handleSubmit={handleEditBlog}
      initialValues={initialValues}
      validationSchema={editValidationSchema}
    />
  );
};

export default EditBlogPage;
