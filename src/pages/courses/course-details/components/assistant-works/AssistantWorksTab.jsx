import { useQuery } from "@tanstack/react-query";
import { getAssistanceWork } from "../../../../../core/services/assistance/assistance.service";
import { getAllCourseAssistance } from "../../../../../core/services/course/course-assistance/course-assistance.service";
import { getAssistantWorkColumns } from "./columns";
import { useState } from "react";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import SearchInput from "../../../../../common/components/search/SearchInput";
import { Button } from "reactstrap";
import { Plus } from "react-feather";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import AssistantWorkModal from "./components/AssistantWorkModal";

const AssistantWorksTab = ({ CourseId }) => {
  const { data: works, isPending } = useQuery({
    queryKey: ["course", "assistantWorks"],
    queryFn: getAssistanceWork,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const { data: assistants, isPending: isAssistantsPending } = useQuery({
    queryKey: ["course", "assistants"],
    queryFn: getAllCourseAssistance,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const courseAssistants =
    assistants?.filter((el) => el.courseId === CourseId) ?? [];

  const assistantIds = courseAssistants.map((el) => el.id);

  const courseWorks = works?.filter((el) =>
    assistantIds.includes(el.assistanceId),
  );

  const [selectedWork, setSelectedWork] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const columns = getAssistantWorkColumns(
    setSelectedWork,
    setShowEditModal,
    courseAssistants,
  );

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredWorks = courseWorks
    ?.filter(
      (el) =>
        el.worktitle?.toLowerCase().includes(query) ||
        el.workDescribe?.toLowerCase().includes(query),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const [pageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredWorks?.length ?? 0) / 10);
  const listByPage = getPageItems({
    list: filteredWorks ?? [],
    pageNumber,
    rowsOfPage: 10,
  });

  console.log(works);

  return (
    <>
      <div className="d-flex align-items-start flex-wrap gap-1 mb-2">
        <SearchInput
          placeholder="جستجوی وظایف..."
          delay={500}
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
        />

        <Button
          color="primary"
          outline
          disabled={!courseAssistants.length}
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} className="me-50" />
          افزودن وظیفه
        </Button>
      </div>

      <ListTable
        columns={columns}
        data={listByPage}
        isPending={isPending || isAssistantsPending}
      />

      <PaginationComponent
        total={pageCount}
        pageNumber={pageNumber}
        onPageChange={setPageNumber}
      />

      {(showAddModal || showEditModal) && (
        <AssistantWorkModal
          open={showAddModal || showEditModal}
          toggle={() => {
            setShowAddModal(false);
            setShowEditModal(false);
          }}
          work={showEditModal ? selectedWork : null}
          courseAssistants={courseAssistants}
        />
      )}
    </>
  );
};
export default AssistantWorksTab;
