import { Modal, ModalHeader, ModalBody } from "reactstrap";
import { Clipboard, Calendar } from "react-feather";
import { dateConversion } from "../../../../../utility/utils/dateConversion";

const HomeworkDetailsModal = ({ open, homework, toggle, onClosed }) => {
  return (
    <Modal isOpen={open} toggle={toggle} onClosed={onClosed} centered>
      <ModalHeader toggle={toggle}>جزئیات تکلیف</ModalHeader>
      <ModalBody>
        <div className="d-flex align-items-center gap-1 mb-2">
          <Clipboard size={32} className="text-primary flex-shrink-0" />
          <div>
            <h4 className="mb-50">{homework?.hwTitle}</h4>

            <span className="text-muted">گروه {homework?.groupName}</span>
          </div>
        </div>
        <h6 className="mb-1">توضیحات تکلیف</h6>
        <div
          className="border rounded p-1 mb-1 text-break"
          style={{ whiteSpace: "pre-wrap" }}
        >
          {homework?.hwDescribe || "بدون توضیحات"}
        </div>
        <div className="border rounded p-1 d-flex align-items-center gap-1 mb-2">
          <Calendar size={24} className="text-primary flex-shrink-0" />
          <div>
            <span className="text-muted">تاریخ ایجاد تکلیف</span>
            <div className="fw-bold">
              {dateConversion(homework?.homeWorkDate, "long")}
            </div>
          </div>
        </div>
      </ModalBody>
    </Modal>
  );
};

export default HomeworkDetailsModal;
