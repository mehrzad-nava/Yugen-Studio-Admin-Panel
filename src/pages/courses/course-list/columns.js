import Avatar from "@components/avatar";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { Badge } from "reactstrap";
import { Eye, Edit } from "react-feather";
import { Button } from "reactstrap";
import { Link } from "react-router-dom";

export const columns = [
  {
    name: "دوره",
    minWidth: "250px",
    selector: (row) => row.courseId,
    sortable: true,

    cell: (row) => (
      <div className="d-flex align-items-center">
        <Avatar
          img={row.tumbImageAddress || undefined}
          initials
          color="light-primary"
          content={row.fName || "کاربر"}
          className="me-1"
          imgWidth={"40px"}
          imgHeight={"40px"}
          imgClassName="object-fit-cover"
        />

        <div className="d-flex flex-column">
          <span className="fw-bolder">{row.title}</span>
          <small className="text-muted">{row.fullName}</small>
        </div>
      </div>
    ),
  },
  {
    name: "قیمت",
    selector: (row) => row.cost.toLocaleString(),
    minWidth: "150px",
  },
  {
    name: "تاریخ شروع",
    selector: (row) => dateConversion(row.startTime, "long"),
    minWidth: "150px",
  },
  {
    name: "تاریخ تمام",
    selector: (row) => dateConversion(row.endTime, "long"),
    minWidth: "150px",
  },
  {
    name: "وضعیت",
    cell: (row) => (
      <Badge color={row.isActive ? "success" : "danger"} pill>
        {row.isActive ? "درحال برگزاری" : "به اتمام رسیده"}
      </Badge>
    ),
  },
  {
    name: "عملیات",
    minWidth: "130px",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Button
          tag={Link}
          to={`/courses/details/${row.courseId}`}
          color="primary"
          size="sm"
          outline
          className="btn-icon"
          title="مشاهده جزئیات"
        >
          <Eye size={16} />
        </Button>

        <Button
          tag={Link}
          to={`/courses/edit/${row.courseId}`}
          color="warning"
          size="sm"
          outline
          className="btn-icon"
          title="ویرایش دوره"
        >
          <Edit size={16} />
        </Button>
      </div>
    ),
  },
];
