import { Eye } from "react-feather";
import { Button } from "reactstrap";

export const getClassRoomColumns = (
  setSelectedClassRoom,
  setShowDetailModal,
) => [
  {
    name: "نام کلاس",
    selector: (row) => row.classRoomName ?? "نامشخص",
  },
  {
    name: "ساختمان",
    selector: (row) =>
      row.building?.buildingName
        ? `${row.building.buildingName} (طبقه ${row.building.floor ?? "—"})`
        : "نامشخص",
  },
  {
    name: "ظرفیت",
    selector: (row) => row.capacity ?? 0,
    sortable: true,
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
      <Button
        color="primary"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => {
          setSelectedClassRoom(row);
          setShowDetailModal(true);
        }}
      >
        <Eye size={16} />
      </Button>
    ),
  },
];
