import { dateConversion } from "../../../utility/utils/dateConversion";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  courseGroup,
  deleteCourseReserve,
  sendReserveToCourse,
} from "../../../core/services/course/course.service";
import toast from "react-hot-toast";
import { Link, useNavigate, useParams } from "react-router-dom";

import { Check, Eye, Trash2 } from "react-feather";

import { Badge, Button } from "reactstrap";
import UserProjectsList from "../view/UserProjectsList";

const ReservesUserSection = ({ userDetails, isPending }) => {
  const userCourseReserves = userDetails?.courseReserve.toSorted(
    (a, b) => new Date(a.insertDate) - new Date(b.insertDate),
  );
  const { id } = useParams();

  const queryClient = useQueryClient();

  const userDetailInvalidate = () => {
    return queryClient.invalidateQueries({ queryKey: ["user", "details", id] });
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
      sortable: true,
      minWidth: "300px",
      name: "نام دوره",
      selector: (row) => row.courseName,
      cell: (row) => {
        return (
          <div className="d-flex justify-content-left align-items-center">
            <div className="d-flex flex-column">
              <span className="text-truncate fw-bolder">{row.courseName}</span>
            </div>
          </div>
        );
      },
    },
    {
      sortable: true,
      name: "تاریخ رزرو",
      selector: (row) => dateConversion(row.reserverDate, "long"),
    },
    {
      name: "وضعیت",
      selector: (row) => row.accept,
      cell: (row) => (
        <Badge color={row.accept ? "success" : "danger"} pill>
          {row.accept ? "تایید شده" : "تایید نشده"}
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
            to={`/courses/details/${row.courseId}`}
            color="primary"
            outline
            size="sm"
            className="btn-icon"
            title="مشاهده جزئیات دوره"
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
                  studentId: row.userId,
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

  return (
    <>
      <UserProjectsList
        title={"دوره های رزو شده"}
        columns={columns}
        data={userCourseReserves}
        isPending={isPending}
      />
    </>
  );
};
export default ReservesUserSection;
