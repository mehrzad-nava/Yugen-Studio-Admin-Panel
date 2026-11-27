import { Eye, MapPin, Edit2, Power } from "react-feather";
import { Badge, Button } from "reactstrap";

export const getBuildingColumns = (
  setSelectedBuilding,
  setShowDetailModal,
  setShowEditModal,
  changeActiveState,
  isUpdating,
) => [
  {
    name: "ساختمان",
    selector: (row) => `${row.buildingName} (طبقه ${row.floor ?? "—"})`,
  },
  {
    name: "موقعیت ساختمان",
    cell: (row) => (
      <Button
        color="primary"
        outline
        size="sm"
        className="d-flex align-items-center gap-50"
        onClick={() => {
          setSelectedBuilding(row);
          setShowDetailModal(true);
        }}
      >
        <MapPin size={14} />
        نمایش موقعیت
      </Button>
    ),
  },
  {
    name: "وضعیت",
    cell: (row) => (
      <Badge color={row.active ? "light-success" : "light-danger"}>
        {row.active ? "فعال" : "غیرفعال"}
      </Badge>
    ),
  },
  {
    name: "عملیات",
    width: "150px",
    grow: 0,
    center: true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-50">
        <Button
          color="primary"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedBuilding(row);
            setShowDetailModal(true);
          }}
        >
          <Eye size={16} />
        </Button>
        <Button
          color="warning"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedBuilding(row);
            setShowEditModal(true);
          }}
        >
          <Edit2 size={16} />
        </Button>
        <Button
          color={row.active ? "danger" : "success"}
          outline
          size="sm"
          className="btn-icon"
          disabled={isUpdating}
          title={row.active ? "غیرفعال کردن" : "فعال کردن"}
          onClick={() =>
            changeActiveState({
              id: row.id,
              active: !row.active,
            })
          }
        >
          <Power size={16} />
        </Button>
      </div>
    ),
  },
];
