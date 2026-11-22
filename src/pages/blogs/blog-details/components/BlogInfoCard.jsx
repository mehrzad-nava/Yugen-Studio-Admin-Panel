import { User } from "react-feather";
import SideCardInfo from "../../../../common/components/sharing-details/SideCardInfo";
import { title } from "process";
import { data } from "jquery";
import { dateConversion } from "../../../../utility/utils/dateConversion";

const BlogInfoCard = ({ detail }) => {
  const courseImage =
    detail?.currentImageAddress || detail?.currentImageAddressTumb;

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
        courseImage={courseImage}
        title={detail?.title}
        isActive={detail?.isActive}
        userName={detail?.addUserFullName}
        rowCubeData={rowCubeData}
        detailSectionTitle={"جزئیات خبر"}
        detailSectionData={detailSectionData}
      />
    </>
  );
};
export default BlogInfoCard;
