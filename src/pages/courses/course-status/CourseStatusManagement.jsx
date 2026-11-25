import { useState } from "react";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import SearchInput from "../../../common/components/search/SearchInput";
import { Col, Row } from "reactstrap";
import { useQuery } from "@tanstack/react-query";
import { getCourseStatuses } from "../../../core/services/course/course-status/courseStatus.service";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { getCourseStatusColumns } from "./columns";
import EditStatusModal from "./components/EditStatusModal";
import StatusSideCard from "./components/StatusSideCard";
import AddStatusModal from "./components/AddStatusModal";

const CourseStatusManagement = () => {
  const { data: courseStatuses, isPending } = useQuery({
    queryKey: ["courseStatus", "list"],
    queryFn: getCourseStatuses,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filtered = courseStatuses?.filter((el) =>
    el.statusName?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filtered?.length / 10);
  const ListByPage = getPageItems({
    list: filtered,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  const [selectedStatus, setSelectedStatus] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const columns = getCourseStatusColumns(setSelectedStatus, setShowEditModal);

  const [showAddModal, setShowAddModal] = useState(false);
  const toggleAddModal = () => setShowAddModal((prev) => !prev);

  return (
    <>
      <BreadCrumbs
        title="مدیریت وضعیت"
        data={[{ title: "دوره‌ها", link: "/courses/list" }, { title: "وضعیت" }]}
      />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی وضعیت‌ها..."
        delay={500}
      />
      <Row>
        <Col xl="3" lg="4" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <StatusSideCard
            courseStatuses={courseStatuses}
            onAdd={toggleAddModal}
          />
        </Col>
        <Col xl="9" lg="8" xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <ListTable
            columns={columns}
            data={ListByPage}
            isPending={isPending}
          />

          <PaginationComponent
            total={pageCount}
            pageNumber={PageNumber}
            onPageChange={setPageNumber}
          />
        </Col>
      </Row>

      <EditStatusModal
        open={showEditModal}
        toggle={() => setShowEditModal((prev) => !prev)}
        status={selectedStatus}
      />

      <AddStatusModal open={showAddModal} toggle={toggleAddModal} />
    </>
  );
};
export default CourseStatusManagement;
