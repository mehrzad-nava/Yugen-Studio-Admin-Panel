import { useQuery } from "@tanstack/react-query";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import { getTechnologyList } from "../../../core/services/technology/technology.service";
import SearchInput from "../../../common/components/search/SearchInput";
import { useState } from "react";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { Col, Row } from "reactstrap";
import TechnologySideCard from "./components/TechnologySideCard";
import { getTechnologyColumns } from "./columns";
import TechnologyDetailModal from "./components/TechnologyDetailModal";
import EditTechnologyModal from "./components/EditTechnologyModal";

const TechnologyManagement = () => {
  const { data: technologies, isPending } = useQuery({
    queryKey: ["technology", "list"],
    queryFn: getTechnologyList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const [selectedTechnology, setSelectedTechnology] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const columns = getTechnologyColumns(setSelectedTechnology, setShowModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredtechnologies = technologies?.filter(
    (el) =>
      el.techName?.toLowerCase().includes(query) ||
      el.describe?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredtechnologies?.length / 10);
  const ListByPage = getPageItems({
    list: filteredtechnologies,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت تکنولوژی"
        data={[
          { title: "دوره‌ها", link: "/courses/list" },
          { title: "مدیریت تکنولوژی" },
        ]}
      />

      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی تکنولوژی‌ها..."
        delay={500}
      />
      <Row>
        <Col xl="3" lg="4" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <TechnologySideCard technologies={technologies} />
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

      <TechnologyDetailModal
        open={showModal}
        toggle={() => setShowModal((prev) => !prev)}
        technology={selectedTechnology}
        onEdit={(technology) => {
          setShowModal(false);
          setSelectedTechnology(technology);
          setShowEditModal(true);
        }}
      />
      <EditTechnologyModal
        open={showEditModal}
        toggle={() => setShowEditModal((prev) => !prev)}
        technology={selectedTechnology}
      />
    </>
  );
};

export default TechnologyManagement;
