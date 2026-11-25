import Avatar from "../../../../../@core/components/avatar";
import { Eye } from "react-feather";
import { Button } from "reactstrap";
import { Link } from "react-router-dom";

export const courseStudentsColumns = [
  {
    name: "نام دانشجو",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Avatar
          img={row.currentPictureAddress || undefined}
          content={`${row.fName ?? ""} ${row.lName ?? ""}`}
          initials
          imgWidth={40}
          imgHeight={40}
          imgClassName="object-fit-cover"
        />

        <span className="fw-bolder">
          {row.fName ?? "کاربر"} {row.lName ?? "آکادمی"}
        </span>
      </div>
    ),
  },
  {
    name: "ایمیل",
    selector: (row) => row.gmail || "نامشخص",
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
      <Button
        tag={Link}
        to={`/users/details/${row.id}`}
        color="primary"
        outline
        size="sm"
        className="btn-icon"
      >
        <Eye size={16} />
      </Button>
    ),
  },
];
