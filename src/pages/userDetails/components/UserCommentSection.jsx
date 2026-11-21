import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { commentManagment } from "../../../core/services/users/users.service";
import UserProjectsList from "../view/UserProjectsList";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { Badge, Button } from "reactstrap";
import { Check, Eye, Trash2 } from "react-feather";
import {
  acceptCourseComment,
  deleteCourseComment,
} from "../../../core/services/comment/comments.service";
import toast from "react-hot-toast";
import { useState } from "react";
import ShowDetailInfoCommentModal from "../../../common/components/comment-modal/ShowDetailInfoCommentModal";

const UserCommentSection = () => {
  const queryClient = useQueryClient();
  const { id: userId } = useParams();
  const commentFilterForRec = {
    PageNumber: 1,
    RowsOfPage: 100,
    userId,
  };

  const {
    mutate: acceptComment,
    isPending: isPendingAcceptComment,
    variables: acseptId,
  } = useMutation({
    mutationFn: acceptCourseComment,

    onSuccess: (response) => {
      toast.success(response?.data?.message || "کامنت تایید شد");
      queryClient.invalidateQueries({
        queryKey: ["user", "comments", userId, commentFilterForRec],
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
      queryClient.invalidateQueries({
        queryKey: ["user", "comments", userId, commentFilterForRec],
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message, "حذف ناموفق");
    },
  });

  const [showModal, setShowModal] = useState(false);
  const toggleShowModal = () => setShowModal((prev) => !prev);
  const [selectedComment, setSelectedComment] = useState(null);

  const { data: userCommnets, isPending } = useQuery({
    queryKey: ["user", "comments", userId, commentFilterForRec],
    queryFn: () => commentManagment(commentFilterForRec),
    select: (response) => response?.data?.comments,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const columns = [
    {
      sortable: true,
      maxWidth: "200px",
      name: "نام دوره",
      cell: (row) => (
        <span className="text-dark fw-bolder d-block w-100 text-truncate">
          {row.courseTitle}
        </span>
      ),
    },
    {
      maxWidth: "200px",
      name: "عنوان کامنت",
      cell: (row) => (
        <span
          title={row.commentTitle}
          className="text-dark fw-bolder d-block w-100 text-truncate"
        >
          {row.commentTitle}
        </span>
      ),
    },
    {
      name: "متن کامنت",
      maxWidth: "250px",
      cell: (row) => (
        <span title={row.describe} className="d-block w-100 text-truncate">
          {row.describe}
        </span>
      ),
    },

    {
      sortable: true,
      name: "تاریخ کامنت",
      selector: (row) => dateConversion(row.insertDate, "long"),
    },
    {
      name: "وضعیت",
      cell: (row) => (
        <Badge color={row.accept ? "success" : "danger"} pill>
          {row.accept ? "تایید شده" : "تایید نشده"}
        </Badge>
      ),
    },
    {
      name: "عملیات",
      minWidth: "200px",
      cell: (row) => (
        <div className="d-flex align-items-center gap-1">
          <Button
            onClick={() => {
              setSelectedComment(row);
              toggleShowModal();
            }}
            color="primary"
            outline
            size="sm"
            className="btn-icon"
            title="مشاهده جزئیات"
          >
            <Eye size={16} />
          </Button>
          {!row.accept && (
            <Button
              onClick={() => {
                acceptComment(row.commentId);
              }}
              disabled={
                row.accept ||
                (isPendingAcceptComment && acseptId === row.commentId)
              }
              color="success"
              outline
              size="sm"
              className={`btn-icon ${
                isPendingAcceptComment && acseptId === row.commentId
                  ? "opacity-25"
                  : ""
              }`}
              title="تایید کامنت"
            >
              <Check size={16} />
            </Button>
          )}
          <Button
            onClick={() => {
              deleteComment(row.commentId);
            }}
            disabled={isPendingDeleteComment && deleteId === row.commentId}
            color="danger"
            outline
            size="sm"
            className={`btn-icon ${
              isPendingDeleteComment && deleteId === row.commentId
                ? "opacity-25"
                : ""
            }`}
            title="حذف کامنت "
          >
            <Trash2 size={16} />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <>
      <UserProjectsList
        title={"نظرات کاربر"}
        columns={columns}
        data={userCommnets}
        isPending={isPending}
      />
      <ShowDetailInfoCommentModal
        open={showModal}
        toggle={toggleShowModal}
        comment={selectedComment}
        courseTitle={selectedComment?.courseTitle}
        commentTitle={selectedComment?.commentTitle}
        describe={selectedComment?.describe}
        insertDate={selectedComment?.insertDate}
        accept={selectedComment?.accept}
        likeCount={selectedComment?.likeCount}
        disslikeCount={selectedComment?.disslikeCount}
        replyCount={selectedComment?.replyCount}
      />
    </>
  );
};
export default UserCommentSection;
