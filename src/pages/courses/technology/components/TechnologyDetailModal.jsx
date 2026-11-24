import { Modal, ModalHeader, ModalBody, ModalFooter, Button } from "reactstrap";

const TechnologyDetailModal = ({ open, toggle, technology, onEdit }) => {
  return (
    <Modal isOpen={open} toggle={toggle} centered size="md">
      <ModalHeader toggle={toggle}>جزئیات تکنولوژی</ModalHeader>

      <ModalBody>
        <div className="mb-2">
          <h6 className="fw-bolder text-dark mb-50">نام تکنولوژی</h6>
          <span className="text-muted">{technology?.techName || "نامشخص"}</span>
        </div>

        <div>
          <h6 className="fw-bolder text-dark mb-50">توضیحات تکنولوژی</h6>
          <p className="text-muted mb-0">
            {technology?.describe || "توضیحاتی ثبت نشده است"}
          </p>
        </div>
      </ModalBody>

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          انصراف
        </Button>
        {onEdit && (
          <Button color="primary" onClick={() => onEdit(technology)}>
            ویرایش
          </Button>
        )}
      </ModalFooter>
    </Modal>
  );
};

export default TechnologyDetailModal;
