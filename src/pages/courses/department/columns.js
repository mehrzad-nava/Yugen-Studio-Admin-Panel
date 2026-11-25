import { Eye } from "react-feather";
import { Button } from "reactstrap";

export const getDepartmentColumns = (setSelectedDepartment, setShowModal) => [
  {
    name: "نام بخش",
    cell: (row) => <span className="fw-bolder">{row.depName || "نامشخص"}</span>,
  },
  {
    name: "ساختمان",
    cell: (row) => (
      <span>
        {row.buildingName || "نامشخص"}
        {row.building?.floor != null && ` (طبقه ${row.building.floor})`}
      </span>
    ),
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
          setSelectedDepartment(row);
          setShowModal(true);
        }}
      >
        <Eye size={16} />
      </Button>
    ),
  },
];
