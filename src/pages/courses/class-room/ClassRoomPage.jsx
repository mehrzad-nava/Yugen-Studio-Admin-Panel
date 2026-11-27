import { useQuery } from "@tanstack/react-query";
import { getAllClassrooms } from "../../../core/services/classroom/classroom.service";
import { useState } from "react";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { getClassRoomColumns } from "./columns";
import { Col, Row } from "reactstrap";
import SearchInput from "../../../common/components/search/SearchInput";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import ClassRoomSideCard from "./components/ClassRoomSideCard";
import ClassRoomDetailModal from "./components/ClassRoomDetailModal";
import AddClassRoomModal from "./components/AddClassRoomModal";
import EditClassRoomModal from "./components/EditClassRoomModal";

const ClassRoomPage = () => {
  const { data: classrooms, isPending } = useQuery({
    queryKey: ["classroom", "list"],
    queryFn: getAllClassrooms,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const [selectedClassRoom, setSelectedClassRoom] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const columns = getClassRoomColumns(setSelectedClassRoom, setShowDetailModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredClassRooms = classrooms?.filter(
    (el) =>
      el.classRoomName?.toLowerCase().includes(query) ||
      el.building?.buildingName?.toLowerCase().includes(query) ||
      String(el.capacity).includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredClassRooms?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredClassRooms,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت کلاس‌ها"
        data={[
          { title: "دوره‌ها", link: "/courses/list" },
          { title: "کلاس‌ها" },
        ]}
      />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی کلاس‌ها..."
        delay={500}
      />
      <Row>
        <Col xl={3} lg={4} xs={12}>
          <ClassRoomSideCard
            total={classrooms?.length}
            onAdd={() => setShowAddModal(true)}
          />
        </Col>

        <Col xl={9} lg={8} xs={12}>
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

      <ClassRoomDetailModal
        open={showDetailModal}
        toggle={() => setShowDetailModal(false)}
        classroom={selectedClassRoom}
        onEdit={() => {
          setShowDetailModal(false);
          setShowEditModal(true);
        }}
      />
      <EditClassRoomModal
        open={showEditModal}
        toggle={() => setShowEditModal(false)}
        classroom={selectedClassRoom}
      />
      <AddClassRoomModal
        open={showAddModal}
        toggle={() => setShowAddModal(false)}
      />
    </>
  );
};
export default ClassRoomPage;
