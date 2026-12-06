import { Eye } from "react-feather";
import { Link } from "react-router-dom";
import { Button } from "reactstrap";

export const columns = [
  {
    name: "شناسه",
    selector: (row) => row.userId,
    sortable: true,
    maxWidth: "100px",
  },
  {
    name: "ایمیل",
    selector: (row) => row.gmail,
    minWidth: "250px",
  },
  {
    name: "شماره تماس",
    selector: (row) => row.phoneNumber,
    minWidth: "150px",
  },
  {
    name: "عملیات",
    maxWidth: "100px",

    cell: (row) => (
      <Button
        tag={Link}
        to={`/users/details/${row.userId}`}
        color="primary"
        size="sm"
        outline
        className="btn-icon"
        title="مشاهده جزئیات"
        aria-label="مشاهده جزئیات دانشجو"
      >
        <Eye size={16} />
      </Button>
    ),
  },
];
