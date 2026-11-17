import {
  Badge,
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "reactstrap";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { BookOpen, MessageCircle, ThumbsDown, ThumbsUp } from "react-feather";

const ShowDetailInfoCommentModal = ({ open, toggle, comment }) => {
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
                <h5 className="mb-25">{comment.courseTitle}</h5>

                <small className="text-muted">
                  {dateConversion(comment.insertDate, "long")}
                </small>
              </div>

              <Badge color={comment.accept ? "light-success" : "light-danger"}>
                {comment.accept ? "تایید شده" : "تایید نشده"}
              </Badge>
            </div>

            <hr />

            <small className="text-muted fw-bold">عنوان کامنت</small>
            <h5 className="mt-50 mb-2 text-dark fw-bold">{comment.commentTitle}</h5>

            <small className="text-muted fw-bold">متن کامنت</small>
            <p className="mt-50 text-dark ">{comment.describe}</p>

            <hr />

            <div className="d-flex align-items-center gap-2">
              <div className="d-flex align-items-center gap-50">
                <ThumbsUp size={18} className="text-success" />
                {comment.likeCount}
              </div>

              <div className="d-flex align-items-center gap-50">
                <ThumbsDown size={18} className="text-danger" />
                {comment.disslikeCount}
              </div>

              <div className="d-flex align-items-center gap-50">
                <MessageCircle size={18} />
                {comment.replyCount}
              </div>
            </div>
          </>
        )}
      </ModalBody>

      {/* <ModalFooter></ModalFooter> */}
    </Modal>
  );
};
export default ShowDetailInfoCommentModal;
