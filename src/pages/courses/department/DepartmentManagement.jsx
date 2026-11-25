import { useQuery } from "@tanstack/react-query";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import SearchInput from "../../../common/components/search/SearchInput";
import { useState } from "react";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { Col, Row } from "reactstrap";
// import DepartmentSideCard from "./components/DepartmentSideCard";
// import { getDepartmentColumns } from "./columns";
// import DepartmentDetailModal from "./components/DepartmentDetailModal";
// import EditDepartmentModal from "./components/EditDepartmentModal";
import { getDepartmentList } from "../../../core/services/department/department.service";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { getDepartmentColumns } from "./columns";
import DepartmentDetailModal from "./components/DepartmentDetailModal";
import EditDepartmentModal from "./components/EditDepartmentModal";
import DepartmentSideCard from "./components/DepartmentSideCard";
import AddDepartmentModal from "./components/AddDepartmentModal";

const DepartmentManagement = () => {
  const { data: departments, isPending } = useQuery({
    queryKey: ["department", "list"],
    queryFn: getDepartmentList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const toggleAddModal = () => setShowAddModal((prev) => !prev);

  const columns = getDepartmentColumns(setSelectedDepartment, setShowModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredDepartments = departments?.filter(
    (el) =>
      el.depName?.toLowerCase().includes(query) ||
      el.buildingName?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredDepartments?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredDepartments ?? [],
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت بخش‌ها"
        data={[
          { title: "دوره‌ها", link: "/courses/list" },
          { title: "مدیریت بخش‌ها" },
        ]}
      />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی بخش‌ها..."
        delay={500}
      />
      <Row>
        <Col xl="3" lg="4" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <DepartmentSideCard
            departments={departments}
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

      <DepartmentDetailModal
        open={showModal}
        toggle={() => setShowModal((prev) => !prev)}
        department={selectedDepartment}
        onEdit={(department) => {
          setShowModal(false);
          setSelectedDepartment(department);
          setShowEditModal(true);
        }}
      />

      <EditDepartmentModal
        open={showEditModal}
        toggle={() => setShowEditModal((prev) => !prev)}
        department={selectedDepartment}
      />

      <AddDepartmentModal open={showAddModal} toggle={toggleAddModal} />
    </>
  );
};

export default DepartmentManagement;
