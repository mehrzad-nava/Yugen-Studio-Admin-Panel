import { User } from "react-feather";
import SideCardInfo from "../../../../common/components/sharing-details/SideCardInfo";
import { title } from "process";
import { data } from "jquery";
import { dateConversion } from "../../../../utility/utils/dateConversion";
import { Button, Card, CardBody } from "reactstrap";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeDeactiveBlog } from "../../../../core/services/blogs/blogs.service";
import toast from "react-hot-toast";

const InfoCardBtn = ({
  color,
  text,
  tag = "button",
  children,
  onClick,
  disabled = false,
}) => {
  return (
    <Button
      color={color}
      className="w-100"
      tag={tag}
      onClick={onClick}
      disabled={disabled}
    >
      <span>{text}</span>
      {children}
    </Button>
  );
};

const BlogInfoCard = ({ detail }) => {
  const blogImage =
    detail?.currentImageAddress || detail?.currentImageAddressTumb;

  console.log(detail);

  const queryClient = useQueryClient();
  const { mutate: toggleBlogActive, isPending } = useMutation({
    mutationFn: activeDeactiveBlog,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت دوره تغییر کرد");
      await queryClient.invalidateQueries({
        queryKey: ["blog", "details", detail?.id],
      });
      await queryClient.invalidateQueries({
        queryKey: ["blog", "list"],
      });
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "تغییر وضعیت دوره ناموفق بود",
      );
    },
  });

  const navigate = useNavigate();

  const rowCubeData = [
    {
      colxs: 6,
      Icon: User,
      title: "بازدید",
      content: detail?.currentView ?? 0,
    },
    {
      colxs: 6,
      Icon: User,
      title: "رتبه",
      content: detail?._count?.newsRate ?? 0,
    },
  ];

  const detailSectionData = [
    {
      name: "دسته‌بندی",
      data: detail?.newsCatregoryName,
    },
    {
      name: "تاریخ انتشار",
      data: detail?.insertDate
        ? dateConversion(detail.insertDate, "long")
        : null,
    },
    {
      name: "آخرین ویرایش",
      data: detail?.updateDate
        ? dateConversion(detail.updateDate, "long")
        : null,
    },
    {
      name: "تعداد کامنت‌ها",
      data: detail?._count?.newsComment ?? 0,
    },
    {
      name: "تعداد لایک‌ها",
      data: detail?.currentLikeCount ?? 0,
    },
    {
      name: "تعداد دیسلایک‌ها",
      data: detail?.currentDissLikeCount ?? 0,
    },
    {
      name: "تعداد علاقه‌مندی‌ها",
      data: detail?.inUsersFavoriteCount ?? 0,
    },
    {
      name: "کلمات کلیدی",
      data: detail?.keyword,
    },
    {
      name: "نمایش در اسلایدر",
      data: detail?.isSlider ? "بله" : "خیر",
    },
  ];
  return (
    <>
      <SideCardInfo
        blogImage={blogImage}
        title={detail?.title}
        isActive={detail?.active}
        userName={detail?.addUserFullName}
        rowCubeData={rowCubeData}
        detailSectionTitle={"جزئیات بلاگ"}
        detailSectionData={detailSectionData}
      />
      <Card>
        <CardBody className="d-flex flex-column gap-2">
          <InfoCardBtn
            color="primary"
            text="ویرایش دوره"
            onClick={() => navigate(`/blogs/edit/${detail.id}`)}
          ></InfoCardBtn>
          <InfoCardBtn
            color={detail?.active ? "success" : "danger"}
            text={detail?.active ? "فعال" : "غیرفعال"}
            disabled={isPending || !detail?.id}
            onClick={() =>
              toggleBlogActive({
                active: !detail?.active,
                id: detail?.id,
              })
            }
          />
        </CardBody>
      </Card>
    </>
  );
};
export default BlogInfoCard;
