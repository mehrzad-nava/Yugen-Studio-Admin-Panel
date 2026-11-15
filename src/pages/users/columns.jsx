import Avatar from "@components/avatar";
import { Archive, FileText, MoreVertical, Trash2 } from "react-feather";
import { Link } from "react-router-dom";
import {
  Badge,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  UncontrolledDropdown,
} from "reactstrap";

export const columns = [
  {
    name: "شناسه",
    selector: (row) => row.id,
    sortable: true,
    maxWidth: "100px",
  },
  {
    name: "کاربر",
    minWidth: "250px",
    selector: (row) => row.userName,
    sortable: true,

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
          imgClassName='object-fit-cover'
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
    name: "شماره موبایل",
    selector: (row) => row.phoneNumber,
    minWidth: "150px",
  },
  {
    name: "نقش",
    minWidth: "150px",

    cell: (row) => (
      <div className="d-flex flex-wrap gap-1">
        {row.roles?.map((role) => (
          <Badge
            key={role}
            color={role === "admin" ? "light-danger" : "light-primary"}
            pill
          >
            {role}
          </Badge>
        ))}
      </div>
    ),
  },
  {
    name: "Actions",
    minWidth: "100px",
    cell: (row) => (
      <div className="column-action">
        <UncontrolledDropdown>
          <DropdownToggle tag="div" className="btn btn-sm">
            <MoreVertical size={14} className="cursor-pointer" />
          </DropdownToggle>
          <DropdownMenu>
            <DropdownItem
              tag={Link}
              className="w-100"
              to={`/user/details/${row.id}`}
              // onClick={() => store.dispatch(getUser(row.id))}
            >
              <FileText size={14} className="me-50" />
              <span className="align-middle">Details</span>
            </DropdownItem>
            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={(e) => e.preventDefault()}
            >
              <Archive size={14} className="me-50" />
              <span className="align-middle">Edit</span>
            </DropdownItem>
            <DropdownItem
              tag="a"
              href="/"
              className="w-100"
              onClick={(e) => {
                e.preventDefault();
                store.dispatch(deleteUser(row.id));
              }}
            >
              <Trash2 size={14} className="me-50" />
              <span className="align-middle">Delete</span>
            </DropdownItem>
          </DropdownMenu>
        </UncontrolledDropdown>
      </div>
    ),
  },
];
