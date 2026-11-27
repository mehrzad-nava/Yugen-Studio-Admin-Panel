import { useQuery } from "@tanstack/react-query";
import { getAllTerms } from "../../../core/services/course/course.service";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import TermStatsCards from "./components/TermStatsCards";
import SearchInput from "../../../common/components/search/SearchInput";
import { Button } from "reactstrap";
import { Clock, Plus } from "react-feather";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { useState } from "react";
import { getTermColumns } from "./columns";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import AddTermModal from "./components/term-form/AddTermModal";
import EditTermModal from "./components/term-form/EditTermModal";
import AddTermTimeModal from "./components/time-form/AddTermTimeModal";
import EditTermTimeModal from "./components/time-form/EditTermTimeModal";

const TermManagement = () => {
  const { data: terms, isPending } = useQuery({
    queryKey: ["term", "list"],
    queryFn: getAllTerms,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  console.log(terms);

  const [selectedTerm, setSelectedTerm] = useState(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const [showAddTimeModal, setShowAddTimeModal] = useState(false);
  const [showEditTimeModal, setShowEditTimeModal] = useState(false);

  const columns = getTermColumns(
    setSelectedTerm,
    setShowEditModal,
    setShowEditTimeModal,
  );

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredTerms = terms?.filter(
    (el) =>
      el.termName?.toLowerCase().includes(query) ||
      el.id?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredTerms?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredTerms ?? [],
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت ترم‌ها"
        data={[
          { title: "دوره‌ها", link: "/courses/list" },
          { title: "ترم‌ها" },
        ]}
      />
      <TermStatsCards terms={terms} />
      <div className="d-flex flex-column flex-sm-row flex-wrap align-items-start gap-1 mb-2">
        <SearchInput
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
          placeholder="جستجوی ترم‌ها..."
          delay={500}
        />

        <div className="d-flex align-items-start gap-1 mb-2">
          <Button
            color="primary"
            outline
            className="d-flex align-items-center gap-50"
            onClick={() => setShowAddModal(true)}
          >
            <Plus size={16} />
            افزودن ترم
          </Button>
          <Button
            color="primary"
            outline
            className="d-flex align-items-center gap-50"
            onClick={() => setShowAddTimeModal(true)}
          >
            <Clock size={16} />
            افزودن زمان
          </Button>
        </div>
      </div>

      <ListTable columns={columns} data={ListByPage} isPending={isPending} />
      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />

      <AddTermModal open={showAddModal} toggle={() => setShowAddModal(false)} />

      <EditTermModal
        open={showEditModal}
        toggle={() => setShowEditModal(false)}
        term={selectedTerm}
      />

      <AddTermTimeModal
        open={showAddTimeModal}
        toggle={() => setShowAddTimeModal(false)}
        terms={terms}
      />

      <EditTermTimeModal
        open={showEditTimeModal}
        toggle={() => setShowEditTimeModal(false)}
        term={selectedTerm}
      />
    </>
  );
};
export default TermManagement;
