import { Badge, Button } from "reactstrap";
import { Check, Eye } from "react-feather";
import { Link } from "react-router-dom";
import { dateConversion } from "../../../utility/utils/dateConversion";

export const getTicketColumns = ({ type, accept, isAcceptPending }) => [
  {
    name: "موضوع تیکت",
    selector: (row) => row.problem,
    grow: 2,
  },
  {
    name: "وضعیت",
    cell: (row) => (
      <Badge
        pill
        color={
          row.isDone
            ? "light-secondary"
            : row.supporterId
            ? "light-success"
            : "light-warning"
        }
      >
        {row.isDone
          ? "بسته شده"
          : row.supporterId
          ? "در حال بررسی"
          : "در انتظار پشتیبان"}
      </Badge>
    ),
  },
  {
    name: "تاریخ بروزرسانی",
    selector: (row) => row.updateDate,
    sortable: true,
    cell: (row) => dateConversion(row.updateDate, "long"),
  },
  {
    name: "عملیات",
    width: "130px",
    grow: 0,
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Button
          tag={Link}
          to={`/tickets/chat/${row.id}`}
          color="primary"
          outline
          size="sm"
          className="btn-icon"
          title="مشاهده تیکت"
        >
          <Eye size={16} />
        </Button>

        {type === "pending" && !row.supporterId && !row.isDone && (
          <Button
            color="success"
            outline
            size="sm"
            className="btn-icon text-success"
            disabled={isAcceptPending}
            onClick={() => accept(row.id)}
            title="پذیرش تیکت"
          >
            <Check size={16} />
          </Button>
        )}
      </div>
    ),
  },
];
