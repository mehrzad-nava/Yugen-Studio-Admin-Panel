import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Badge,
} from "reactstrap";

const DepartmentDetailModal = ({ open, toggle, department, onEdit }) => {
  return (
    <Modal isOpen={open} toggle={toggle} centered size="md">
      <ModalHeader toggle={toggle}>جزئیات دپارتمان</ModalHeader>

      {department && (
        <ModalBody>
          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-bolder">نام دپارتمان:</span>
            <span>{department.depName}</span>
          </div>

          <hr />

          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-bolder">نام ساختمان:</span>
            <span>{department.buildingName || "نامشخص"}</span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-2">
            <span className="fw-bolder">طبقه ساختمان:</span>
            <span>{department.building?.floor ?? "نامشخص"}</span>
          </div>

          <div className="d-flex justify-content-between align-items-center">
            <span className="fw-bolder">وضعیت ساختمان:</span>
            <Badge
              color={
                department.building?.active ? "light-success" : "light-danger"
              }
            >
              {department.building?.active ? "فعال" : "غیرفعال"}
            </Badge>
          </div>
        </ModalBody>
      )}

      <ModalFooter className="d-flex justify-content-between">
        <Button color="secondary" outline onClick={toggle}>
          بستن
        </Button>
        
        <Button
          color="primary"
          onClick={() => onEdit(department)}
        >
          ویرایش دپارتمان
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default DepartmentDetailModal;
