import { Badge, Button } from "reactstrap";
import { Edit, Eye, Heart, MessageSquare, Star } from "react-feather";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { Link } from "react-router-dom";
import Avatar from "@components/avatar";

export const columns = [
  {
    name: "بلاگ",
    minWidth: "300px",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1 py-1">
        <Avatar
          img={
            row.currentImageAddressTumb || row.currentImageAddress || undefined
          }
          initials
          color="light-primary"
          content={row.title || "بلاگ"}
          className="me-1"
          imgWidth="40px"
          imgHeight="40px"
          imgClassName="object-fit-cover"
        />

        <div className="d-flex flex-column">
          <span
            className="fw-bolder text-truncate"
            style={{ maxWidth: "220px" }}
          >
            {row.title}
          </span>

          <small
            className="text-muted text-truncate"
            style={{ maxWidth: "220px" }}
          >
            {row.miniDescribe || "بدون توضیحات"}
          </small>
        </div>
      </div>
    ),
  },
  {
    name: "دسته‌بندی",
    minWidth: "160px",
    cell: (row) => (
      <Badge color="light-primary">
        {row.newsCatregoryName || "بدون دسته‌بندی"}
      </Badge>
    ),
  },
  {
    name: "نویسنده",
    minWidth: "110px",
    selector: (row) => row.userId,
    sortable: true,
    cell: (row) => (
      <Button
        tag={Link}
        to={`/users/details/${row.userId}`}
        color="flat-primary"
        size="sm"
        className="fw-bolder"
      >
        کاربر #{row.userId}
      </Button>
    ),
  },
  {
    name: "تاریخ انتشار",
    minWidth: "170px",
    cell: (row) => (
      <span className="text-muted">
        {dateConversion(row.insertDate, "long")}
      </span>
    ),
  },
  {
    name: "وضعیت",
    minWidth: "130px",
    cell: (row) => (
      <Badge color={row.isActive ? "light-success" : "light-danger"} pill>
        {row.isActive ? "فعال" : "غیرفعال"}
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
          to={`/blogs/details/${row.id}`}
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
          to={`/blogs/edit/${row.id}`}
          color="warning"
          size="sm"
          outline
          className="btn-icon"
          title="ویرایش بلاگ"
        >
          <Edit size={16} />
        </Button>
      </div>
    ),
  },
];
