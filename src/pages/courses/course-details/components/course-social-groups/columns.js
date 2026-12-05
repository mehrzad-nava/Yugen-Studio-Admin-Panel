import { Edit2 } from "react-feather";
import { Button } from "reactstrap";

export const getSocialGroupColumns = (setSelectedGroup, setShowEditModal) => [
  {
    name: "نام گروه",
    selector: (row) => row.groupName,
  },
  {
    name: "لینک گروه",
    cell: (row) => (
      <a
        href={row.groupLink ?? undefined}
        target="_blank"
        rel="noopener noreferrer"
      >
        {row.groupLink}
      </a>
    ),
  },
  {
    name: "عنوان دوره",
    selector: (row) => row.course?.title,
  },
  {
    name: "عملیات",
    width: "110px",
    grow: 0,
    center: true,
    cell: (row) => (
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
        <Edit2 size={16} className="text-warning" />
      </Button>
    ),
  },
];
