import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  changeBuildingActiveState,
  getAllBuildings,
} from "../../core/services/building/building.service";
import { useState } from "react";
import { getBuildingColumns } from "./columns";
import { getPageItems } from "../../utility/utils/getPageItems";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import SearchInput from "../../common/components/search/SearchInput";
import { Col, Row } from "reactstrap";
import ListTable from "../../common/components/tabels/ListTable";
import PaginationComponent from "../../common/components/pagination/PaginationComponent";
import BuildingSideCard from "./components/BuildingSideCard";
import toast from "react-hot-toast";
import BuildingDetailModal from "./components/BuildingDetailModal";
import AddBuildingModal from "./components/modal-form/AddBuildingModal";
import EditBuildingModal from "./components/modal-form/EditBuildingModal";

const BuildingsPage = () => {
  const { data: buildings, isPending } = useQuery({
    queryKey: ["building", "list"],
    queryFn: getAllBuildings,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const queryClient = useQueryClient();

  const { mutate: changeActiveState, isPending: isUpdating } = useMutation({
    mutationFn: changeBuildingActiveState,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت ساختمان تغییر کرد");

      await queryClient.invalidateQueries({
        queryKey: ["building", "list"],
      });
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "تغییر وضعیت ساختمان ناموفق بود",
      );
    },
  });

  console.log(buildings);

  const [selectedBuilding, setSelectedBuilding] = useState(null);

  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);

  const columns = getBuildingColumns(
    setSelectedBuilding,
    setShowDetailModal,
    setShowEditModal,
    changeActiveState,
    isUpdating,
  );

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredBuildings = buildings
    ?.filter(
      (el) =>
        el.buildingName?.toLowerCase().includes(query) ||
        String(el.floor ?? "").includes(query),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredBuildings?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredBuildings ?? [],
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs title="مدیریت ساختمان‌ها" data={[{ title: "ساختمان‌ها" }]} />

      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی ساختمان‌ها..."
        delay={500}
      />

      <Row>
        <Col xl={3} lg={4} xs={12}>
          <BuildingSideCard
            total={buildings?.length}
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

      <BuildingDetailModal
        open={showDetailModal}
        toggle={() => setShowDetailModal(false)}
        building={selectedBuilding}
      />

      <AddBuildingModal
        open={showAddModal}
        toggle={() => setShowAddModal(false)}
      />

      <EditBuildingModal
        open={showEditModal}
        toggle={() => setShowEditModal(false)}
        building={selectedBuilding}
      />
    </>
  );
};
export default BuildingsPage;
