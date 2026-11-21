import { Badge, Modal, ModalBody, ModalHeader } from "reactstrap";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { BookOpen, MessageCircle, ThumbsDown, ThumbsUp } from "react-feather";

const ShowDetailInfoCommentModal = ({
  open,
  toggle,
  comment,
  courseTitle,
  commentTitle = "",
  describe = "",
  insertDate = "",
  accept = "",
  likeCount,
  disslikeCount,
  replyCount,
}) => {
  return (
    <Modal isOpen={open} toggle={toggle} centered scrollable size="lg">
      <ModalHeader toggle={toggle}>جزئیات کامنت</ModalHeader>

      <ModalBody>
        {comment && (
          <>
            <div className="d-flex align-items-center gap-1">
              <div className="bg-light-primary rounded p-1">
                <BookOpen size={22} />
              </div>
              <div className="flex-grow-1">
                {courseTitle != null && (
                  <h5 className="mb-25">{courseTitle}</h5>
                )}
                {insertDate && (
                  <small className="text-muted">
                    {dateConversion(insertDate, "long")}
                  </small>
                )}
              </div>
              {accept !== "" && (
                <Badge color={accept ? "light-success" : "light-danger"}>
                  {accept ? "تایید شده" : "تایید نشده"}
                </Badge>
              )}
            </div>

            <hr />

            <small className="text-muted fw-bold">عنوان کامنت</small>
            <h5 className="mt-50 mb-2 text-dark fw-bold">{commentTitle}</h5>
            <small className="text-muted fw-bold">متن کامنت</small>
            <p className="mt-50 text-dark">{describe}</p>

            {(likeCount != null ||
              disslikeCount != null ||
              replyCount != null) && (
              <>
                <hr />

                <div className="d-flex align-items-center gap-2">
                  {likeCount != null && (
                    <div className="d-flex align-items-center gap-50">
                      <ThumbsUp size={18} className="text-success" />
                      {likeCount}
                    </div>
                  )}
                  {disslikeCount != null && (
                    <div className="d-flex align-items-center gap-50">
                      <ThumbsDown size={18} className="text-danger" />
                      {disslikeCount}
                    </div>
                  )}
                  {replyCount != null && (
                    <div className="d-flex align-items-center gap-50">
                      <MessageCircle size={18} />
                      {replyCount}
                    </div>
                  )}
                </div>
              </>
            )}
          </>
        )}
      </ModalBody>
    </Modal>
  );
};

export default ShowDetailInfoCommentModal;
