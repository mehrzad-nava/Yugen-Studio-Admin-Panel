import { Badge, Button } from "reactstrap";
import { Eye } from "react-feather";
import { Link } from "react-router-dom";
import { dateConversion } from "../../../../../utility/utils/dateConversion";

export const columns = [
  {
    name: "دانشجو",
    minWidth: "140px",
    selector: (row) => row.studentId,
    sortable: true,
    cell: (row) => (
      <Button
        tag={Link}
        to={`/users/details/${row.studentId}`}
        color="flat-primary"
        size="sm"
        className="fw-bolder"
      >
        کاربر #{row.studentId}
      </Button>
    ),
  },
  {
    name: "مبلغ پرداخت",
    minWidth: "160px",
    cell: (row) => (
      <span className="fw-bolder text-success">
        {Number(row.Paid).toLocaleString()}
      </span>
    ),
  },
  {
    name: "شماره فاکتور",
    minWidth: "160px",
    cell: (row) => (
      <span className="fw-bolder">
        {row.PaymentInvoiceNumber || "ثبت نشده"}
      </span>
    ),
  },
  {
    name: "تاریخ پرداخت",
    minWidth: "170px",
    cell: (row) => (
      <span className="text-muted">
        {dateConversion(row.PeymentDate, "long")}
      </span>
    ),
  },
  {
    name: "وضعیت",
    minWidth: "140px",
    cell: (row) => (
      <Badge color={row.accept ? "light-success" : "light-warning"} pill>
        {row.accept ? "تأیید شده" : "تأیید نشده"}
      </Badge>
    ),
  },
  {
    name: "رسید پرداخت",
    minWidth: "140px",

    cell: (row) =>
      row.paymentImage ? (
        <Button
          tag="a"
          href={row.paymentImage}
          color="primary"
          outline
          size="sm"
          className="d-flex align-items-center gap-50"
        >
          <Eye size={16} />
          مشاهده رسید
        </Button>
      ) : (
        <span className="text-muted">بدون رسید</span>
      ),
  },
];
