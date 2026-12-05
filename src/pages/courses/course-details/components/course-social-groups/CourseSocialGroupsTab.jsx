import { useQuery } from "@tanstack/react-query";
import { getAllCourseSocialGroups } from "../../../../../core/services/course/course-social-group/course-social-group.service";
import { useState } from "react";
import { Button } from "reactstrap";
import { Plus } from "react-feather";
import { getSocialGroupColumns } from "./columns";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import SearchInput from "../../../../../common/components/search/SearchInput";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import AddSocialGroupModal from "./components/AddSocialGroupModal";
import EditSocialGroupModal from "./components/EditSocialGroupModal";

const CourseSocialGroupsTab = ({ CourseId }) => {
  const { data: socialGroups, isPending } = useQuery({
    queryKey: ["course", "socialGroups"],
    queryFn: getAllCourseSocialGroups,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const columns = getSocialGroupColumns(setSelectedGroup, setShowEditModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredGroups = socialGroups
    ?.filter(
      (el) =>
        el.courseId === CourseId &&
        (el.groupName?.toLowerCase().includes(query) ||
          el.groupLink?.toLowerCase().includes(query)),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const [pageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredGroups?.length ?? 0) / 10);
  const listByPage = getPageItems({
    list: filteredGroups ?? [],
    pageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <div className="d-flex align-items-start flex-wrap gap-1 mb-2">
        <SearchInput
          placeholder="جستجوی گروه‌های مجازی..."
          delay={500}
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
        />

        <Button color="primary" outline onClick={() => setShowAddModal(true)}>
          <Plus size={16} className="me-50" />
          افزودن گروه مجازی
        </Button>
      </div>

      <ListTable columns={columns} data={listByPage} isPending={isPending} />

      <PaginationComponent
        total={pageCount}
        pageNumber={pageNumber}
        onPageChange={setPageNumber}
      />

      <AddSocialGroupModal
        open={showAddModal}
        toggle={() => setShowAddModal(false)}
        CourseId={CourseId}
      />

      <EditSocialGroupModal
        open={showEditModal}
        toggle={() => setShowEditModal(false)}
        group={selectedGroup}
      />
    </>
  );
};
export default CourseSocialGroupsTab;
