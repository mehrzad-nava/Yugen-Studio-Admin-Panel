import {
  Book,
  MessageSquare,
  Star,
  ThumbsDown,
  ThumbsUp,
  User,
  Users,
} from "react-feather";
import MoreDetailTab from "../../../../../common/components/sharing-details/MoreDetailTab";

const DetailsTabSection = ({ detail }) => {
  const statsData = [
    {
      Icon: MessageSquare,
      title: "تعداد کامنت‌ها",
      content: detail?.courseCommentTotal ?? 0,
      color: "primary",
    },
    {
      Icon: User,
      title: "تعداد دانشجویان",
      content: detail?.courseStudent?.length ?? 0,
      color: "success",
    },
    {
      Icon: Book,
      title: "تعداد رزروها",
      content: detail?.reserveUserTotal ?? 0,
      color: "warning",
    },
    {
      Icon: Users,
      title: "ظرفیت دوره",
      content: detail?.capacity ?? 0,
      color: "info",
    },
  ];

  const interactionData = [
    {
      Icon: ThumbsUp,
      title: "تعداد لایک‌ها",
      content: detail?.likeCount ?? 0,
      color: "success",
    },
    {
      Icon: ThumbsDown,
      title: "تعداد دیسلایک‌ها",
      content: detail?.dissLikeCount ?? 0,
      color: "danger",
    },
    {
      Icon: Star,
      title: "امتیاز دوره",
      content: detail?.courseRate?.toFixed(1) ?? 0,
      color: "warning",
    },
    {
      Icon: MessageSquare,
      title: "تعداد کامنت‌ها",
      content: detail?.courseCommentTotal ?? 0,
      color: "primary",
    },
  ];

  return (
    <MoreDetailTab
      title="جزئیات دوره"
      statsData={statsData}
      interactionData={interactionData}
      miniDescribe={detail?.miniDescribe}
      describe={detail?.describe}
      tags={detail?.courseTeches}
      tagsTitle="تکنولوژی‌های دوره"
      googleTitle={detail?.googleTitle}
    />
  );
};

export default DetailsTabSection;
