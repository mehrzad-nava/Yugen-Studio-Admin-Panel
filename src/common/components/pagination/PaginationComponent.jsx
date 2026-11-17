import ResponsivePaginationComponent from "react-responsive-pagination";
import { useFilterParams } from "../../../hooks/useFilterParams";

const PaginationComponent = ({ total, pageNumber }) => {
  const { setPagination } = useFilterParams();

  if ((total ?? 0) <= 1) return null;

  return (
    <ResponsivePaginationComponent
      current={pageNumber ?? 1}
      total={total ?? 0}
      onPageChange={(page) =>
        setPagination({
          key: "PageNumber",
          value: page,
        })
      }
      maxWidth={500}
    />
  );
};
export default PaginationComponent;
