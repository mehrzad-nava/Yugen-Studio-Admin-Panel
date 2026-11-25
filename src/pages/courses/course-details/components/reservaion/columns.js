import Avatar from "@components/avatar";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Check, Eye, Trash2 } from "react-feather";
import { Badge, Button } from "reactstrap";
import { deleteCourseReserve } from "../../../../../core/services/course/course.service";
import toast from "react-hot-toast";
import { Link, useParams } from "react-router-dom";

export const useCourseReserveColumns = (setSelectedReserve) => {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const userDetailInvalidate = () => {
    return queryClient.invalidateQueries({
      queryKey: ["course", "reserves", id],
    });
  };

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

          {!row.accept && (
            <Button
              onClick={() => setSelectedReserve(row)}
              disabled={row.accept}
              color="success"
              outline
              size="sm"
              className="btn-icon"
              title="تایید رزرو"
            >
              <Check size={16} />
            </Button>
          )}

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
