import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Badge,
} from "reactstrap";
import BuildingMap from "./BuildingMap";

const BuildingDetailModal = ({ open, toggle, building }) => {
  return (
    <Modal isOpen={open} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>جزئیات ساختمان</ModalHeader>

      <ModalBody>
        <div className="d-flex flex-column gap-2">
          <div className="d-flex justify-content-between">
            <span className="text-muted">نام ساختمان:</span>
            <span className="fw-bolder">{building?.buildingName}</span>
          </div>

          <div className="d-flex justify-content-between">
            <span className="text-muted">طبقه:</span>
            <span>{building?.floor}</span>
          </div>

          <div className="d-flex justify-content-between">
            <span className="text-muted">وضعیت ساختمان:</span>
            <Badge color={building?.active ? "light-success" : "light-danger"}>
              {building?.active ? "فعال" : "غیرفعال"}
            </Badge>
          </div>

          <hr className="my-0" />

          <h5 className="fw-bolder mb-0">موقعیت ساختمان</h5>
          
          <div className="d-flex justify-content-between">
            <span className="text-muted">عرض جغرافیایی:</span>
            <span>{building?.latitude ?? "نامشخص"}</span>
          </div>

          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">طول جغرافیایی:</span>
            <span>{building?.longitude ?? "نامشخص"}</span>
          </div>
        </div>

        {open && (
          <BuildingMap
            latitude={building?.latitude ?? 36.59}
            longitude={building?.longitude ?? 53.06}
          />
        )}
      </ModalBody>

      <ModalFooter>
        <Button color="secondary" outline onClick={toggle}>
          بستن
        </Button>
      </ModalFooter>
    </Modal>
  );
};

export default BuildingDetailModal;
