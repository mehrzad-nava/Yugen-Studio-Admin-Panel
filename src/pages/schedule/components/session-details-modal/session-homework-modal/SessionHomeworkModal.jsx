import { useState } from "react";
import { Modal, ModalHeader, ModalBody, Button, Spinner } from "reactstrap";
import { Plus } from "react-feather";
import { useSessionHomework } from "../../../../../hooks/session-hooks/useSessionHomework";
import AddHomework from "./add-homework/AddHomework";
import SessionHomeworkList from "./SessionHomeworkList";

const SessionHomeworkModal = ({ open, toggle, sessionId, sessionTitle }) => {
  const [isAddingHomework, setIsAddingHomework] = useState(false);

  const { data: homework, isPending, isError } = useSessionHomework(sessionId);
  console.log("Session homework:", homework);

  const closeAddHomework = () => {
    setIsAddingHomework(false);
  };

  return (
    <Modal isOpen={open} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>تکالیف جلسه</ModalHeader>
      <ModalBody>
        <div className="d-flex mb-2 align-items-center justify-content-between">
          <h4 className="mb-0">{sessionTitle}</h4>
          {!isAddingHomework && (
            <Button
              color="primary"
              outline
              onClick={() => setIsAddingHomework(true)}
            >
              <Plus size={16} className="me-50" />
              افزودن تکلیف
            </Button>
          )}
        </div>
        {isAddingHomework && (
          <AddHomework
            sessionId={sessionId}
            onClose={closeAddHomework}
            isOpen={isAddingHomework}
          />
        )}
        {isPending && (
          <div className="text-center p-3">
            <Spinner color="primary" />
          </div>
        )}
        {isError && (
          <div className="text-danger text-center p-2">
            خطا در دریافت تکالیف جلسه
          </div>
        )}
        {!isPending && !isError && <SessionHomeworkList homework={homework} />}
      </ModalBody>
    </Modal>
  );
};

export default SessionHomeworkModal;
