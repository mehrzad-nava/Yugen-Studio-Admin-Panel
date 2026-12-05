import Avatar from "@components/avatar";
import {
  Archive,
  Edit,
  Eye,
  FileText,
  MoreVertical,
  Shield,
  Trash2,
} from "react-feather";
import { Link } from "react-router-dom";
import {
  Badge,
  Button,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";
import { dateConversion } from "../../utility/utils/dateConversion";

const roleColors = {
  superadmin: "light-info",
  admin: "light-danger",
  teacher: "light-success",
  student: "light-primary",
};

export const getUserColumns = (setSelectedUser, setShowRoleModal) => [
  {
    name: "شناسه",
    selector: (row) => row.id,
    sortable: true,
    maxWidth: "100px",
  },
  {
    name: "کاربر",
    minWidth: "250px",
    cell: (row) => (
      <div className="d-flex align-items-center">
        <Avatar
          img={row.currentPictureAddress || undefined}
          initials
          color="light-primary"
          content={row.fName || "کاربر"}
          className="me-1"
          imgWidth={"40px"}
          imgHeight={"40px"}
          imgClassName="object-fit-cover"
        />

        <div className="d-flex flex-column">
          <span className="fw-bolder">
            {(row.fName ?? "کاربر") + " " + (row.lName ?? "آکادمی")}
          </span>
          <small className="text-muted">{row.phoneNumber}</small>
        </div>
      </div>
    ),
  },
  {
    name: "ایمیل",
    selector: (row) => row.gmail,
    minWidth: "300px",
  },
  {
    sortable: true,
    name: "تاریخ ثبت حساب",
    selector: (row) => dateConversion(row.insertDate, "long"),
    minWidth: "150px",
  },
  {
    name: "نقش",
    minWidth: "330px",
    cell: (row) => (
      <div className="d-flex flex-wrap gap-1">
        {row.roles.length !== 0 ? (
          row.roles.map((role, index) => (
            <Badge
              key={index}
              color={roleColors[role]}
              className="text-capitalize"
            >
              {role}
            </Badge>
          ))
        ) : (
          <Badge color="light-warning">فاقد نفش</Badge>
        )}
      </div>
    ),
  },
  {
    name: "عملیات",
    minWidth: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
      <div className="d-flex gap-1">
        <Button
          tag={Link}
          to={`/users/details/${row.id}`}
          color="primary"
          size="sm"
          outline
          className="btn-icon"
          title="مشاهده جزئیات"
        >
          <Eye size={16} />
        </Button>
        <Button
          color="warning"
          size="sm"
          outline
          className="btn-icon"
          title="مدیریت نقش‌ها"
          onClick={() => {
            setSelectedUser(row);
            setShowRoleModal(true);
          }}
        >
          <Shield size={16} className="text-warning" />
        </Button>
      </div>
    ),
  },
];
