import {
  Eye,
  Heart,
  MessageSquare,
  Star,
  ThumbsDown,
  ThumbsUp,
} from "react-feather";
import MoreDetailTab from "../../../../../common/components/sharing-details/MoreDetailTab";

const BlogMoreDetailsTabs = ({ detail }) => {
    
  const statsData = [
    {
      Icon: Eye,
      title: "بازدیدها",
      content: detail?.currentView ?? 0,
      color: "primary",
    },
    {
      Icon: MessageSquare,
      title: "کامنت‌ها",
      content: detail?.commentsCount ?? 0,
      color: "success",
    },
    {
      Icon: Heart,
      title: "علاقه‌مندی‌ها",
      content: detail?.inUsersFavoriteCount ?? 0,
      color: "danger",
    },
    {
      Icon: Star,
      title: "امتیازها",
      content: detail?.newsRate?.count ?? 0,
      color: "warning",
    },
  ];

  const interactionData = [
    {
      Icon: ThumbsUp,
      title: "تعداد لایک‌ها",
      content: detail?.currentLikeCount ?? 0,
      color: "success",
    },
    {
      Icon: ThumbsDown,
      title: "تعداد دیسلایک‌ها",
      content: detail?.currentDissLikeCount ?? 0,
      color: "danger",
    },
    {
      Icon: Star,
      title: "امتیاز خبر",
      content: detail?.newsRate?.avg?.toFixed(1) ?? 0,
      color: "warning",
    },
    {
      Icon: MessageSquare,
      title: "تعداد کامنت‌ها",
      content: detail?._count?.newsComment ?? 0,
      color: "primary",
    },
  ];

  const keywords = detail?.keyword?.split(",");

  return (
    <MoreDetailTab
      title="جزئیات خبر"
      statsData={statsData}
      interactionData={interactionData}
      miniDescribe={detail?.miniDescribe}
      describe={detail?.describe}
      tags={keywords}
      tagsTitle="کلمات کلیدی"
      googleTitle={detail?.googleTitle}
    />
  );
};
export default BlogMoreDetailsTabs;
