import Avatar from "../../@core/components/avatar";
import { Check, Eye, Trash2 } from "react-feather";
import { Badge, Button } from "reactstrap";
import { Link } from "react-router-dom";

export const getAllCommentsColumns = (
  setSelectedComment,
  setShowModal,
  acceptComment,
  deleteComment,
  isAcceptPending,
  isDeletePending,
) => [
  {
    name: "نام کاربر",
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Avatar
          img={row.pictureAddress || undefined}
          content={row.author || "کاربر"}
          initials
          imgWidth={40}
          imgHeight={40}
          imgClassName="object-fit-cover"
        />
        <Link to={`/users/details/${row.userId}`} className="fw-bolder">
          {row.author && row.author != "null null"
            ? row.author
            : "کاربر اکادمی"}
        </Link>
      </div>
    ),
  },
  {
    name: "نام دوره",
    cell: (row) => (
      <Link to={`/courses/details/${row.courseId}`}>{row.courseTitle}</Link>
    ),
  },
  {
    name: "عنوان دیدگاه",
    selector: (row) => row.title || "بدون عنوان",
  },
  {
    name: "متن دیدگاه",
    selector: (row) => row.describe || "بدون متن",
  },
  {
    name: "وضعیت",
    cell: (row) => (
      <Badge color={row.accept ? "light-success" : "light-danger"}>
        {row.accept ? "تأیید شده" : "تأیید نشده"}
      </Badge>
    ),
  },
  {
    name: "عملیات",
    width: "160px",
    grow: 0,
    cell: (row) => (
      <div className="d-flex align-items-center gap-50">
        <Button
          color="primary"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedComment(row);
            setShowModal(true);
          }}
        >
          <Eye size={16} />
        </Button>
        {!row.accept && (
          <Button
            color="success"
            outline
            size="sm"
            className="btn-icon"
            disabled={isAcceptPending}
            onClick={() => acceptComment(row.id)}
          >
            <Check size={16} />
          </Button>
        )}
        <Button
          color="danger"
          outline
          size="sm"
          className="btn-icon"
          disabled={isDeletePending}
          onClick={() => deleteComment(row.id)}
        >
          <Trash2 size={16} />
        </Button>
      </div>
    ),
  },
];
