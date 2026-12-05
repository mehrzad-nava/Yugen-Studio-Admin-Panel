import { useQuery } from "@tanstack/react-query";
import { getAllCourseAssistance } from "../../../../../core/services/course/course-assistance/course-assistance.service";
import { useState } from "react";
import { getAssistantColumns } from "./columns";
import { Button } from "reactstrap";
import { Plus } from "react-feather";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import SearchInput from "../../../../../common/components/search/SearchInput";
import AssistantModal from "./components/AssistantModal";

const CourseAssistantsTab = ({ CourseId }) => {
  const { data: assistants, isPending } = useQuery({
    queryKey: ["course", "assistants"],
    queryFn: getAllCourseAssistance,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  console.log(assistants);

  const [selectedAssistant, setSelectedAssistant] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const columns = getAssistantColumns(setSelectedAssistant, setShowEditModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredAssistants = assistants
    ?.filter(
      (el) =>
        el.courseId === CourseId &&
        el.assistanceName?.toLowerCase().includes(query),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const [pageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredAssistants?.length ?? 0) / 10);
  const listByPage = getPageItems({
    list: filteredAssistants ?? [],
    pageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <div className="d-flex align-items-start flex-wrap gap-1 mb-2">
        <SearchInput
          placeholder="جستجوی دستیاران..."
          delay={500}
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
        />

        <Button color="primary" outline onClick={() => setShowAddModal(true)}>
          <Plus size={16} className="me-50" />
          افزودن دستیار
        </Button>
      </div>

      <ListTable columns={columns} data={listByPage} isPending={isPending} />

      <PaginationComponent
        total={pageCount}
        pageNumber={pageNumber}
        onPageChange={setPageNumber}
      />

      {(showAddModal || showEditModal) && (
        <AssistantModal
          open={showAddModal || showEditModal}
          toggle={() => {
            setShowAddModal(false);
            setShowEditModal(false);
          }}
          CourseId={CourseId}
          assistant={showEditModal ? selectedAssistant : null}
          assistants={assistants ?? []}
        />
      )}
    </>
  );
};
export default CourseAssistantsTab;
