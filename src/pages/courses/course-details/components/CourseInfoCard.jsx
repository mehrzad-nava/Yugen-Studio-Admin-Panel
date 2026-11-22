import { Card, CardBody, Button } from "reactstrap";
import { Users, Star, ThumbsUp } from "react-feather";
import { dateConversion } from "../../../../utility/utils/dateConversion";
import { Link } from "react-router-dom";
import SideCardInfo from "../../../../common/components/sharing-details/SideCardInfo";

const InfoCardBtn = ({ color, text }) => {
  return (
    <Button
      color={color}
      className="w-100"
      tag={Link}
      // to={`/courses/edit/${detail?.courseId}`}
    >
      {text}
    </Button>
  );
};

const CourseInfoCard = ({ detail }) => {
  const courseImage = detail?.tumbImageAddress || detail?.imageAddress;

  const rowCubeData = [
    {
      colxs: 4,
      Icon: Users,
      title: "گروه‌های دوره",
      content: detail?.courseGroupTotal ?? 0,
    },
    {
      colxs: 4,
      Icon: Star,
      title: "امتیاز دوره",
      content: detail?.courseRate?.toFixed(1) ?? 0,
    },
    {
      colxs: 4,
      Icon: ThumbsUp,
      title: "لایک‌های دوره",
      content: detail?.likeCount ?? 0,
    },
  ];

  const detailSectionData = [
    {
      name: "وضعیت دوره",
      data: detail?.courseStatusName,
    },
    {
      name: "هزینه دوره",
      data: detail?.cost?.toLocaleString(),
      empty: "—",
    },
    {
      name: "تاریخ شروع",
      data: detail?.startTime ? dateConversion(detail.startTime, "long") : null,
      empty: "—",
    },
    {
      name: "تاریخ پایان",
      data: detail?.endTime ? dateConversion(detail.endTime, "long") : null,
      empty: "—",
    },
    {
      name: "ظرفیت دوره",
      data: `${detail?.capacity ?? 0} نفر`,
    },
    {
      name: "دانشجویان ثبت‌نام‌شده",
      data: `${detail?.courseStudent?.length ?? 0} نفر`,
    },
    {
      name: "تعداد رزروها",
      data: detail?.reserveUserTotal ?? 0,
    },
  ];

  return (
    <>
      <SideCardInfo
        courseImage={courseImage}
        title={detail?.title}
        isActive={detail?.isActive}
        userName={detail?.teacherName}
        rowCubeData={rowCubeData}
        detailSectionTitle="جزئیات دوره"
        detailSectionData={detailSectionData}
      />

      <Card>
        <CardBody className="d-flex flex-column gap-2">
          <InfoCardBtn color="primary" text="ویرایش دوره" />
          <InfoCardBtn color="danger" text="غیرفعال" />
          <InfoCardBtn color="info" text="تکنولوژزی و دسته‌بندی" />
          <InfoCardBtn color="warning" text="وضعیت دوره" />
        </CardBody>
      </Card>
    </>
  );
};

export default CourseInfoCard;
