import { Card, CardBody, Button } from "reactstrap";
import { Users, Star, ThumbsUp } from "react-feather";
import { dateConversion } from "../../../../utility/utils/dateConversion";
import { Link } from "react-router-dom";
import SideCardInfo from "../../../../common/components/sharing-details/SideCardInfo";
// import CourseEditModal from "./course-edit-modal/CourseEditModal";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { activeAndDeactiveCourse } from "../../../../core/services/course/course.service";
import toast from "react-hot-toast";
import CourseTechnologyModal from "./course-technology-modal/CourseTechnologyModal";
import CourseStatusModal from "./course-status-modal/CourseStatusModal";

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

const CourseInfoCard = ({ detail }) => {
  const queryClient = useQueryClient();
  const { mutate: toggleCourseActive, isPending } = useMutation({
    mutationFn: activeAndDeactiveCourse,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت دوره تغییر کرد");
      await queryClient.invalidateQueries({
        queryKey: ["course", "details", detail?.courseId],
      });
      await queryClient.invalidateQueries({
        queryKey: ["courses", "list"],
      });
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "تغییر وضعیت دوره ناموفق بود",
      );
    },
  });

  const courseImage = detail?.tumbImageAddress || detail?.imageAddress;
  const [show, setShow] = useState(false);
  const [showTechnologyModal, setShowTechnologyModal] = useState(false);
  const [showStatusModal, setShowStatusModal] = useState(false);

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
          <InfoCardBtn
            color="primary"
            text="ویرایش دوره"
            onClick={() => setShow(true)}
          >
            {/* <CourseEditModal
              initialDetails={detail}
              isOpen={show}
              toggle={() => setShow(false)}
            /> */}
          </InfoCardBtn>
          <InfoCardBtn
            color={detail?.active ? "success" : "danger"}
            text={detail?.active ? "فعال" : "غیرفعال"}
            disabled={isPending || !detail?.courseId}
            onClick={() =>
              toggleCourseActive({
                active: !detail?.active,
                id: detail?.courseId,
              })
            }
          />
          <InfoCardBtn
            color="info"
            text="تکنولوژزی و دسته‌بندی"
            onClick={() => setShowTechnologyModal(true)}
          />
          <InfoCardBtn
            color="warning"
            text="وضعیت دوره"
            onClick={() => setShowStatusModal(true)}
          />
        </CardBody>
      </Card>

      <CourseTechnologyModal
        open={showTechnologyModal}
        toggle={() => setShowTechnologyModal(false)}
        detail={detail}
      />

      <CourseStatusModal
        open={showStatusModal}
        toggle={() => setShowStatusModal(false)}
        detail={detail}
      />
    </>
  );
};

export default CourseInfoCard;
