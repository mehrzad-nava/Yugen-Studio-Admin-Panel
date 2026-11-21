import Avatar from "@components/avatar";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Eye, Trash2 } from "react-feather";
import { Badge, Button } from "reactstrap";
import {
  courseGroup,
  deleteCourseReserve,
  sendReserveToCourse,
} from "../../../../../core/services/course/course.service";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";

export const useCourseReserveColumns = () => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const userDetailInvalidate = () => {
    return queryClient.invalidateQueries({
      queryKey: ["course", "reserves", id],
    });
  };

  const { data: courseGroupData } = useQuery({
    queryKey: ["course", "group", "reserve"],
    queryFn: courseGroup,
    select: (response) => response.data.courseGroupDtos,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 20,
  });

  const {
    mutate: reserveToCourse,
    isPending: acseptIsPending,
    variables: acseptId,
  } = useMutation({
    mutationFn: sendReserveToCourse,

    onSuccess: (response) => {
      toast.success(response?.data?.message);
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },

    onSettled: () => {
      return userDetailInvalidate();
    },
  });

  const {
    mutate: deleteReserve,
    isPending: deleteReserveIsPending,
    variables: deletingId,
  } = useMutation({
    mutationFn: deleteCourseReserve,

    onSuccess: (response) => {
      toast.success(response?.data?.message);
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },

    onSettled: () => {
      return userDetailInvalidate();
    },
  });

  const columns = [
    {
      name: "دانشجو",
      minWidth: "230px",
      selector: (row) => row.studentName,
      sortable: true,

      cell: (row) => (
        <div className="d-flex align-items-center">
          <Avatar
            img={row.studentPhoto || undefined}
            initials
            color="light-primary"
            content={
              row.studentName && row.studentName !== "null null"
                ? row.studentName
                : "کاربر"
            }
            className="me-1"
            imgWidth="40px"
            imgHeight="40px"
            imgClassName="object-fit-cover"
          />

          <div className="d-flex flex-column">
            <span className="fw-bolder">
              {row.studentName && row.studentName !== "null null"
                ? row.studentName
                : "نامشخص"}
            </span>

            <small className="text-muted">شناسه: {row.studentId}</small>
          </div>
        </div>
      ),
    },
    {
      name: "ایمیل",
      minWidth: "240px",
      selector: (row) => row.studentEmail,
      sortable: true,

      cell: (row) => (
        <span className="text-muted">{row.studentEmail || "ثبت نشده"}</span>
      ),
    },
    {
      name: "وضعیت رزرو",
      minWidth: "150px",
      selector: (row) => row.accept,
      sortable: true,

      cell: (row) => (
        <Badge color={row.accept ? "light-success" : "light-warning"} pill>
          {row.accept ? "تأیید شده" : "در انتظار تأیید"}
        </Badge>
      ),
    },
    {
      name: "عملیات",
      minWidth: "160px",
      cell: (row) => (
        <div className="d-flex align-items-center gap-1">
          <Button
            tag={Link}
            to={`/users/details/${row.studentId}`}
            color="primary"
            outline
            size="sm"
            className="btn-icon"
            title="مشاهده جزئیات کاربر"
          >
            <Eye size={16} />
          </Button>

          <Button
            onClick={() => {
              const groups = courseGroupData?.filter(
                (group) => group.CourseId === row.courseId,
              );

              if (!groups?.length) {
                return toast.error("برای این دوره گروهی تعریف نشده است");
              } else if (groups?.length === 1) {
                return reserveToCourse({
                  courseId: row.courseId,
                  courseGroupId: groups[0].groupId,
                  studentId: row.studentId,
                });
              } else toast.error("مشکلی در تایید دوره پیش آمده !");
            }}
            disabled={
              row.accept ||
              !courseGroupData ||
              (acseptIsPending && acseptId?.courseId === row.courseId)
            }
            color="success"
            outline
            size="sm"
            className={`btn-icon ${
              acseptIsPending && acseptId?.courseId === row.courseId
                ? "opacity-25"
                : ""
            }`}
            title="تایید رزرو"
          >
            <Check size={16} />
          </Button>

          <Button
            onClick={() => deleteReserve(row.id)}
            disabled={deletingId === row.id && deleteReserveIsPending}
            color="danger"
            outline
            size="sm"
            className={`btn-icon ${
              deleteReserveIsPending && deletingId === row.id
                ? "opacity-50"
                : ""
            }`}
            title="حذف رزرو"
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return { columns };
};
