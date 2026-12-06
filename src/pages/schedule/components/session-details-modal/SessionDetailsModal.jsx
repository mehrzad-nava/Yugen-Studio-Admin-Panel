import { useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Button,
  Spinner,
  Row,
  Col,
} from "reactstrap";
import {
  Calendar,
  Clock,
  Users,
  Clipboard,
  FilePlus,
  Folder,
} from "react-feather";

import { useSessionDetails } from "../../../../hooks/session-hooks/useSessionDetails";
import AddSessionFileModal from "./add-session-file-modal/AddSessionFileModal";
import SessionFiles from "./SessionFiles";
import SessionHomeworkModal from "./session-homework-modal/SessionHomeworkModal";
import SessionStudentsModal from "./session-students-modal/SessionStudentsModal";
import SessionAttendance from "./SessionAttendance";

const SessionDetailsModal = ({ event, toggle, attendanceStatus }) => {
  const {
    data: sessionDetails,
    isPending,
    isError,
  } = useSessionDetails(event.id);

  const [addFileModal, setAddFileModal] = useState(false);

  const [homeworkModal, setHomeworkModal] = useState(false);

  const [studentsModal, setStudentsModal] = useState(false);

  const toggleHomeworkModal = () => {
    setHomeworkModal((prev) => !prev);
  };

  const toggleAddFileModal = () => {
    setAddFileModal((prev) => !prev);
  };

  const toggleStudentsModal = () => {
    setStudentsModal((prev) => !prev);
  };

  const sessionFiles = sessionDetails?.sessionFileDtos ?? [];

  const sessionDate = event.start?.toLocaleDateString("fa-IR");

  const timeOptions = {
    hour: "2-digit",
    minute: "2-digit",
  };

  const startTime = event.start?.toLocaleTimeString("fa-IR", timeOptions);

  const endTime = event.end?.toLocaleTimeString("fa-IR", timeOptions);

  return (
    <>
      <Modal isOpen={!!event} toggle={toggle} centered size="lg">
        <ModalHeader toggle={toggle}>جزئیات جلسه</ModalHeader>
        <ModalBody>
          {isPending && (
            <div className="text-center p-3">
              <Spinner color="primary" />
            </div>
          )}

          {isError && (
            <div className="text-center text-danger p-2">
              خطا در دریافت اطلاعات جلسه
            </div>
          )}
          {sessionDetails && (
            <>
              <h4 className="mb-2">{sessionDetails.sessionTitle}</h4>
              <Row className="gy-1 mb-2">
                <Col md={6}>
                  <div className="border rounded p-1 d-flex align-items-center gap-1">
                    <Calendar size={24} className="text-primary" />

                    <div>
                      <small className="text-muted">تاریخ برگزاری</small>
                      <div className="fw-bolder">{sessionDate}</div>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="border rounded p-1 d-flex align-items-center gap-1">
                    <Clock size={24} className="text-primary" />

                    <div>
                      <small className="text-muted">ساعت برگزاری</small>
                      <div className="fw-bolder">
                        {startTime} تا {endTime}
                      </div>
                    </div>
                  </div>
                </Col>
              </Row>
              <SessionAttendance
                sessionId={event.id}
                attendanceStatus={attendanceStatus}
              />
              <div className="d-flex flex-wrap gap-1 mb-2">
                <Button color="primary" outline onClick={toggleAddFileModal}>
                  <FilePlus size={16} className="me-50" />
                  افزودن فایل
                </Button>
                <Button color="primary" outline onClick={toggleHomeworkModal}>
                  <Clipboard size={16} className="me-50" />
                  تکالیف
                </Button>
                <Button color="primary" outline onClick={toggleStudentsModal}>
                  <Users size={16} className="me-50" />
                  دانشجویان
                </Button>
              </div>

              <hr />

              <SessionFiles sessionFiles={sessionFiles} sessionId={event.id} />
            </>
          )}
        </ModalBody>
      </Modal>
      {addFileModal && (
        <AddSessionFileModal
          open={addFileModal}
          toggle={toggleAddFileModal}
          sessionId={event.id}
        />
      )}
      {homeworkModal && (
        <SessionHomeworkModal
          open={homeworkModal}
          toggle={toggleHomeworkModal}
          sessionId={event.id}
          sessionTitle={sessionDetails?.sessionTitle}
        />
      )}
      {studentsModal && (
        <SessionStudentsModal
          open={studentsModal}
          toggle={toggleStudentsModal}
          sessionId={event.id}
          sessionTitle={sessionDetails?.sessionTitle}
        />
      )}
    </>
  );
};

export default SessionDetailsModal;
