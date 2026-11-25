import Avatar from "../../../@core/components/avatar";
import { Edit2 } from "react-feather";
import { Button } from "reactstrap";

export const getCourseStatusColumns = (setSelectedStatus, setShowEditModal) => [
  {
    name: "نام وضعیت",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Avatar
          color="light-primary"
          content={row.statusName || "وضعیت"}
          initials
        />
        <span className="fw-bolder">{row.statusName || "نامشخص"}</span>
      </div>
    ),
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
      <Button
        color="warning"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => {
          setSelectedStatus(row);
          setShowEditModal(true);
        }}
      >
        <Edit2 size={16} />
      </Button>
    ),
  },
];
