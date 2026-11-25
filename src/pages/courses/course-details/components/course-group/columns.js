import { Edit2, Trash2 } from "react-feather";
import { Button } from "reactstrap";

export const getCourseGroupColumns = (
  setSelectedGroup,
  setShowEditModal,
  deleteGroup,
  isDeleting,
) => [
  {
    name: "نام گروه",
    selector: (row) => row.groupName ?? "نامشخص",
  },
  {
    name: "ظرفیت گروه",
    selector: (row) => row.groupCapacity ?? 0,
    sortable: true,
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    cell: (row) => (
      <div className="d-flex align-items-center gap-50">
        <Button
          color="warning"
          outline
          size="sm"
          className="btn-icon"
          onClick={() => {
            setSelectedGroup(row);
            setShowEditModal(true);
          }}
        >
          <Edit2 size={16} />
        </Button>
        <Button
          color="danger"
          outline
          size="sm"
          className="btn-icon"
          disabled={isDeleting}
          onClick={() => deleteGroup(row.id)}
        >
          <Trash2 size={16} />
        </Button>
      </div>
    ),
  },
];
