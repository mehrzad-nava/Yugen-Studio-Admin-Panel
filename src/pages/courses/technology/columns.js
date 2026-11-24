import Avatar from "@components/avatar";
import { Button } from "reactstrap";
import { Eye } from "react-feather";

export const getTechnologyColumns = (setSelectedTechnology, setShowModal) => [
  {
    name: "تکنولوژی",
    minWidth: "220px",
    cell: (row) => (
      <div className="d-flex align-items-center py-1">
        <Avatar
          img={row.iconAddress ? row.iconAddress : undefined}
          initials
          color="light-primary"
          content={row.techName || "تکنولوژی"}
          className="me-1"
          imgWidth="40px"
          imgHeight="40px"
          imgClassName="object-fit-cover"
        />

        <span className="fw-bolder">{row.techName || "نامشخص"}</span>
      </div>
    ),
  },
  {
    name: "توضیحات تکنولوژی",
    minWidth: "350px",
    cell: (row) => (
      <span
        className="text-muted text-truncate"
        style={{ maxWidth: "500px" }}
        title={row.describe}
      >
        {row.describe || "بدون توضیحات"}
      </span>
    ),
  },
  {
    name: "عملیات",
    minWidth: "120px",
    center:true,
    cell: (row) => (
      <div className="d-flex align-items-center gap-1">
        <Button
          color="primary"
          outline
          size="sm"
          className="btn-icon"
          title="مشاهده جزئیات"
          onClick={() => {
            setSelectedTechnology(row);
            setShowModal(true);
          }}
        >
          <Eye size={16} />
        </Button>
      </div>
    ),
  },
];
