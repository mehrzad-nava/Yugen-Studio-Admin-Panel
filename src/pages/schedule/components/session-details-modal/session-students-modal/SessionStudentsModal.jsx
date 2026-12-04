import { useState } from "react";
import { Modal, ModalHeader, ModalBody } from "reactstrap";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import SearchInput from "../../../../../common/components/search/SearchInput";
import ListTable from "../../../../../common/components/tabels/ListTable";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import { columns } from "./columns";
import { useSingleSchedule } from "../../../../../hooks/schedule-hooks/useSingleSchedule";

const SessionStudentsModal = ({ open, toggle, sessionId, sessionTitle }) => {
  const [search, setSearch] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

  const {
    data: students = [],
    isPending,
    isError,
  } = useSingleSchedule(sessionId);

  const filteredStudents = students.filter(
    (student) =>
      student.gmail?.toLowerCase().includes(search.toLowerCase()) ||
      student.phoneNumber?.includes(search) ||
      String(student.userId).includes(search),
  );

  const rowsOfPage = 10;

  const studentListByPage = getPageItems({
    list: filteredStudents,
    pageNumber,
    rowsOfPage,
  });

  const pageCount = Math.ceil(filteredStudents.length / 10);

  return (
    <Modal isOpen={open} toggle={toggle} centered size="lg">
      <ModalHeader toggle={toggle}>دانشجویان جلسه</ModalHeader>
      <ModalBody>
        <div className="d-flex align-items-center justify-content-between mb-2">
          <h4 className="mb-0">{sessionTitle}</h4>
          <span className="text-muted">{students.length} دانشجو</span>
        </div>
        {isError ? (
          <div className="text-danger text-center p-2">
            خطا در دریافت اطلاعات دانشجویان
          </div>
        ) : (
          <>
            <SearchInput
              onSearch={(value) => {
                setSearch(value);
                setPageNumber(1);
              }}
              placeholder="جستجوی دانشجویان..."
            />
            <ListTable
              columns={columns}
              data={studentListByPage}
              isPending={isPending}
            />
            {pageCount > 1 && (
              <PaginationComponent
                total={pageCount}
                pageNumber={pageNumber}
                onPageChange={setPageNumber}
              />
            )}
          </>
        )}
      </ModalBody>
    </Modal>
  );
};

export default SessionStudentsModal;
