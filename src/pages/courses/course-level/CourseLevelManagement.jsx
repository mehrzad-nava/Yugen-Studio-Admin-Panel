import { useState } from "react";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import SearchInput from "../../../common/components/search/SearchInput";
import { useQuery } from "@tanstack/react-query";
import { getAllCourseLevels } from "../../../core/services/course/course-level/course-level.service";
import { Col, Row } from "reactstrap";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../../utility/utils/getPageItems";
import LevelSideCard from "./components/LevelSideCard";
import AddLevelModal from "./components/AddLevelModal";
import Avatar from "../../../@core/components/avatar";

const CourseLevelManagement = () => {
  const { data: courseLevels, isPending } = useQuery({
    queryKey: ["courseLevel", "list"],
    queryFn: getAllCourseLevels,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredLevel = courseLevels?.filter((el) =>
    el.levelName?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredLevel?.length / 10);
  const ListByPage = getPageItems({
    list: filteredLevel,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const toggleAddModal = () => setShowAddModal((prev) => !prev);

  const columns = [
    {
      name: "نام سطح",
      cell: (row) => (
        <div className="d-flex align-items-center gap-1">
          <Avatar
            color="light-primary"
            content={row.levelName || "سطح"}
            initials
          />
          <span className="fw-bolder">{row.levelName || "نامشخص"}</span>
        </div>
      ),
    },
  ];

  return (
    <>
      <BreadCrumbs
        title="مدیریت سطح دوره‌ها"
        data={[
          { title: "دوره‌ها", link: "/courses/list" },
          { title: "سطح دوره‌ها" },
        ]}
      />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی دوره ها..."
        delay={500}
      />
      <Row>
        <Col xl="3" lg="4" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <LevelSideCard courseLevels={courseLevels} onAdd={toggleAddModal} />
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

      <AddLevelModal open={showAddModal} toggle={toggleAddModal} />
    </>
  );
};
export default CourseLevelManagement;
