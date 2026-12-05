import { Edit2 } from "react-feather";
import { Button } from "reactstrap";

export const getBlogCategoryColumns = (
  setSelectedCategory,
  setShowEditModal,
) => [
  {
    name: "نام دسته‌بندی",
    selector: (row) => row.categoryName,
  },
  {
    name: "عنوان گوگل (SEO)",
    selector: (row) => row.googleTitle || "—",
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
          setSelectedCategory(row);
          setShowEditModal(true);
        }}
      >
        <Edit2 size={16} className="text-warning"/>
      </Button>
    ),
  },
];
