import { Edit2 } from "react-feather";
import { Button } from "reactstrap";
import { dateConversion } from "../../../../../utility/utils/dateConversion";

export const getAssistantColumns = (setSelectedAssistant, setShowEditModal) => [
  {
    name: "نام دستیار",
    selector: (row) => row.assistanceName,
  },
  {
    name: "عنوان دوره",
    selector: (row) => row.courseName,
  },
  {
    name: "تاریخ ثبت",
    selector: (row) => dateConversion(row.inserDate, "long"),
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
          setSelectedAssistant(row);
          setShowEditModal(true);
        }}
      >
        <Edit2 size={16} className="text-warning" />
      </Button>
    ),
  },
];
