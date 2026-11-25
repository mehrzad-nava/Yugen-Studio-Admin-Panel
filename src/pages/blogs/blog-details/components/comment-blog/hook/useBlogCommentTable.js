import Avatar from "@components/avatar";
import { Button } from "reactstrap";
import { Check, Eye, Trash2 } from "react-feather";
import { useState } from "react";
import { dateConversion } from "../../../../../../utility/utils/dateConversion";
import ShowDetailInfoCommentModal from "../../../../../../common/components/comment-modal/ShowDetailInfoCommentModal";
import { Link } from "react-router-dom";

export const useBlogCommentTable = (blogTitle) => {
  const [selectedComment, setSelectedComment] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const toggleShowModal = () => setShowModal((prev) => !prev);

  const columns = [
    {
      name: "کاربر",
      minWidth: "200px",
      selector: (row) => row.userId,
      sortable: true,
      cell: (row) => (
        <div className="d-flex align-items-center">
          <Avatar
            initials
            color="light-primary"
            content={`کاربر ${row.userId}`}
            className="me-1"
            imgWidth="40px"
            imgHeight="40px"
          />

          <Button
            tag={Link}
            to={`/users/details/${row.studentId}`}
            color="flat-primary"
            size="sm"
            className="fw-bolder"
          >
            کاربر #{row.userId}
          </Button>
        </div>
      ),
    },
    {
      name: "کامنت",
      minWidth: "300px",
      selector: (row) => row.title,
      cell: (row) => (
        <div className="d-flex flex-column py-1" style={{ maxWidth: "280px" }}>
          <span className="fw-bolder text-truncate">
            {row.title || "بدون عنوان"}
          </span>

          <small className="text-muted text-truncate">
            {row.describe || "بدون متن"}
          </small>
        </div>
      ),
    },
    {
      name: "تاریخ ثبت",
      minWidth: "170px",
      cell: (row) =>
        row.inserDate ? dateConversion(row.inserDate, "long") : "نامشخص",
    },
    {
      name: "عملیات",
      minWidth: "130px",
      cell: (row) => (
        <div className="d-flex align-items-center gap-1">
          <Button
            color="primary"
            outline
            size="sm"
            className="btn-icon"
            title="مشاهده جزئیات"
            onClick={() => {
              setSelectedComment(row);
              setShowModal(true);
            }}
          >
            <Eye size={16} />
          </Button>
        </div>
      ),
    },
  ];

  const detailCommentModal = (
    <ShowDetailInfoCommentModal
      open={showModal}
      toggle={toggleShowModal}
      comment={selectedComment}
      courseTitle={blogTitle ?? "بلاگ"}
      commentTitle={selectedComment?.title}
      describe={selectedComment?.describe}
      insertDate={selectedComment?.insertDate}
    />
  );

  return { columns, detailCommentModal };
};
