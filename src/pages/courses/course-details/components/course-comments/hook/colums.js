import Avatar from "@components/avatar";
import { Badge, Button } from "reactstrap";
import { ThumbsUp, ThumbsDown, Eye, Check, Trash2 } from "react-feather";
import { dateConversion } from "../../../../../../utility/utils/dateConversion";
import { useState } from "react";
import ShowDetailInfoCommentModal from "../../../../../../common/components/comment-modal/ShowDetailInfoCommentModal";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  acceptCourseComment,
  deleteCourseComment,
} from "../../../../../../core/services/comment/comments.service";
import toast from "react-hot-toast";

export const useCommentCourseTable = (courseId) => {
  const [selectedComment, setSelectedComment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const toggleShowModal = () => setShowModal((prev) => !prev);

  const queryClient = useQueryClient();

  const {
    mutate: acceptComment,
    isPending: isPendingAcceptComment,
    variables: acceptId,
  } = useMutation({
    mutationFn: acceptCourseComment,

    onSuccess: (response) => {
      toast.success(response?.data?.message || "کامنت تایید شد");

      return queryClient.invalidateQueries({
        queryKey: ["course", "comments", courseId],
      });
    },

    onError: (error) => {
      toast.success(error?.response?.data?.message || "تایید ناموفق");
    },
  });

  const {
    mutate: deleteComment,
    isPending: isPendingDeleteComment,
    variables: deleteId,
  } = useMutation({
    mutationFn: deleteCourseComment,

    onSuccess: (response) => {
      toast.success(response?.data?.message, "کامنت حذف شد");

      return queryClient.invalidateQueries({
        queryKey: ["course", "comments", courseId],
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message, "حذف ناموفق");
    },
  });

  const columns = [
    {
      name: "کاربر",
      minWidth: "220px",
      selector: (row) => row.author,
      sortable: true,

      cell: (row) => (
        <div className="d-flex align-items-center">
          <Avatar
            img={row.pictureAddress || undefined}
            initials
            color="light-primary"
            content={row.author || "کاربر"}
            className="me-1"
            imgWidth="40px"
            imgHeight="40px"
            imgClassName="object-fit-cover"
          />

          <div className="d-flex flex-column">
            <span className="fw-bolder">{row.author}</span>
            <small className="text-muted">شناسه: {row.userId}</small>
          </div>
        </div>
      ),
    },
    {
      name: "کامنت",
      minWidth: "300px",
      selector: (row) => row.title,
      sortable: true,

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
      selector: (row) => row.insertDate,
      sortable: true,

      cell: (row) => dateConversion(row.insertDate, "long"),
    },
    {
      name: "وضعیت",
      minWidth: "140px",
      selector: (row) => row.accept,
      sortable: true,

      cell: (row) => (
        <Badge color={row.accept ? "light-success" : "light-warning"} pill>
          {row.accept ? "تأیید شده" : "در انتظار تأیید"}
        </Badge>
      ),
    },
    {
      name: "عملیات",
      minWidth: "170px",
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

          {!row.accept && (
            <Button
              color="success"
              outline
              size="sm"
              className="btn-icon"
              title="تأیید کامنت"
              onClick={() => acceptComment(row.id)}
              disabled={isPendingAcceptComment}
            >
              <Check size={16} />
            </Button>
          )}

          <Button
            color="danger"
            outline
            size="sm"
            className="btn-icon"
            title="حذف کامنت"
            onClick={() => deleteComment(row.id)}
            disabled={isPendingDeleteComment}
          >
            <Trash2 size={16} />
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
      courseTitle={selectedComment?.courseTitle}
      commentTitle={selectedComment?.title}
      describe={selectedComment?.describe}
      insertDate={selectedComment?.insertDate}
      accept={selectedComment?.accept}
      likeCount={selectedComment?.likeCount}
      disslikeCount={selectedComment?.disslikeCount}
      replyCount={selectedComment?.replyCount}
    />
  );

  return { columns, detailCommentModal };
};
