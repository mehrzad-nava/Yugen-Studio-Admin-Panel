import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Badge,
} from "reactstrap";
import { Edit2 } from "react-feather";

const ClassRoomDetailModal = ({ open, toggle, classroom, onEdit }) => {
  return (
    <Modal isOpen={open} toggle={toggle} centered size="md">
      <ModalHeader toggle={toggle}>جزئیات کلاس</ModalHeader>

      <ModalBody>
        <div className="d-flex flex-column gap-2">
          <div className="d-flex justify-content-between">
            <span className="text-muted">نام کلاس:</span>
            <span className="fw-bolder">
              {classroom?.classRoomName ?? "نامشخص"}
            </span>
          </div>
          <div className="d-flex justify-content-between">
            <span className="text-muted">ظرفیت کلاس:</span>
            <span>{classroom?.capacity ?? 0} نفر</span>
          </div>

          <hr className="my-0" />

          <h5 className="fw-bolder mb-0">اطلاعات ساختمان</h5>

          <div className="d-flex justify-content-between">
            <span className="text-muted">نام ساختمان:</span>
            <span>{classroom?.building?.buildingName}</span>
          </div>

          <div className="d-flex justify-content-between">
            <span className="text-muted">طبقه:</span>
            <span>{classroom?.building?.floor}</span>
          </div>

          <div className="d-flex justify-content-between">
            <span className="text-muted">وضعیت ساختمان:</span>
            <Badge
              color={
                classroom?.building?.active ? "light-success" : "light-danger"
              }
            >
              {classroom?.building?.active ? "فعال" : "غیرفعال"}
            </Badge>
          </div>
        </div>
      </ModalBody>

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          بستن
        </Button>

        <Button
          color="warning"
          outline
          className="d-flex align-items-center gap-50"
          onClick={onEdit}
        >
          <Edit2 size={16} />
          ویرایش کلاس
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default ClassRoomDetailModal;
