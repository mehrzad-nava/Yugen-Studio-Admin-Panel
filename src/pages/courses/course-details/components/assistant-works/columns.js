import { Edit2 } from "react-feather";
import { Button } from "reactstrap";
import { dateConversion } from "../../../../../utility/utils/dateConversion";

export const getAssistantWorkColumns = (
  setSelectedWork,
  setShowEditModal,
  courseAssistants,
) => [
  {
    name: "عنوان وظیفه",
    selector: (row) => row.worktitle,
  },
  {
    name: "نام دستیار",
    selector: (row) =>
      courseAssistants.find((el) => el.id === row.assistanceId)
        ?.assistanceName ?? "—",
  },
  {
    name: "توضیحات",
    selector: (row) => row.workDescribe,
  },
  {
    name: "تاریخ وظیفه",
    selector: (row) => dateConversion(row.workDate, "long"),
  },
  {
    name: "عملیات",
    width: "110px",
    cell: (row) => (
      <Button
        color="warning"
        outline
        size="sm"
        className="btn-icon"
        onClick={() => {
          setSelectedWork(row);
          setShowEditModal(true);
        }}
      >
        <Edit2 size={16} className="text-warning" />
      </Button>
    ),
  },
];
