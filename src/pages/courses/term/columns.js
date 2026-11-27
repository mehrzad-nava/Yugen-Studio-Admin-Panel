import { Clock, Edit2 } from "react-feather";
import { Badge, Button } from "reactstrap";
import { dateConversion } from "../../../utility/utils/dateConversion";

export const getTermColumns = (
  setSelectedTerm,
  setShowEditModal,
  setShowEditTimeModal,
) => [
  {
    name: "آیدی",
    selector: (row) => row.id,
  },
  {
    name: "نام ترم",
    selector: (row) => row.termName ?? "نامشخص",
  },
  {
    name: "تاریخ شروع / پایان",
    selector: (row) =>
      `${dateConversion(row.startDate, "long")} تا ${dateConversion(
        row.endDate,
        "long",
      )}`,
  },
  {
    name: "وضعیت",
    cell: (row) => (
      <Badge color={row.expire ? "light-danger" : "light-success"}>
        {row.expire ? "منقضی شده" : "منقضی نشده"}
      </Badge>
    ),
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-50">
        <Button
          color="warning"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedTerm(row);
            setShowEditModal(true);
          }}
        >
          <Edit2 size={16} />
        </Button>
        <Button
          color="primary"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedTerm(row);
            setShowEditTimeModal(true);
          }}
        >
          <Clock size={16} />
        </Button>
      </div>
    ),
  },
];
