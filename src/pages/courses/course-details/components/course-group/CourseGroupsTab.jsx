import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  deleteCourseGroup,
  getCourseGroups,
} from "../../../../../core/services/course/course.service";
import SearchInput from "../../../../../common/components/search/SearchInput";
import { Button } from "reactstrap";
import { Plus } from "react-feather";
import { useState } from "react";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import { getCourseGroupColumns } from "./columns";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import AddGroupModal from "./components/AddGroupModal";
import EditGroupModal from "./components/EditGroupModal";
import toast from "react-hot-toast";

const CourseGroupsTab = ({ CourseId, TeacherId }) => {
  const { data: groups, isPending } = useQuery({
    queryKey: ["course", "groups", CourseId, TeacherId],
    queryFn: () => getCourseGroups(CourseId, TeacherId),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 10,
  });
  console.log(groups);

  const queryClient = useQueryClient();
  const { mutate: deleteGroup, isPending: isDeleting } = useMutation({
    mutationFn: deleteCourseGroup,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "گروه دوره حذف شد");
      await queryClient.invalidateQueries({
        queryKey: ["course", "groups", CourseId, TeacherId],
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "حذف گروه ناموفق بود");
    },
  });

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const columns = getCourseGroupColumns(
    setSelectedGroup,
    setShowEditModal,
    deleteGroup,
    isDeleting,
  );

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredGroups = groups?.filter((el) =>
    el.groupName?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredGroups?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredGroups,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <div className="d-flex align-items-start gap-1 mb-2">
        <SearchInput
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
          placeholder="جستجوی گروه‌ها..."
          delay={500}
        />

        <Button
          color="primary"
          outline
          className="d-flex align-items-center gap-50 fw-bolder"
          onClick={() => setShowAddModal(true)}
        >
          <Plus size={16} />
          افزودن گروه
        </Button>
      </div>

      <ListTable columns={columns} data={ListByPage} isPending={isPending} />

      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />

      <AddGroupModal
        open={showAddModal}
        toggle={() => setShowAddModal((prev) => !prev)}
        CourseId={CourseId}
      />
      <EditGroupModal
        open={showEditModal}
        toggle={() => setShowEditModal((prev) => !prev)}
        group={selectedGroup}
      />
    </>
  );
};
export default CourseGroupsTab;
