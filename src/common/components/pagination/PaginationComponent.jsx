import ResponsivePaginationComponent from "react-responsive-pagination";
import { useFilterParams } from "../../../hooks/useFilterParams";

const PaginationComponent = ({ total = 0, pageNumber = 1, onPageChange }) => {
  if ((total ?? 0) <= 1) return null;

  return (
    <ResponsivePaginationComponent
      current={pageNumber ?? 1}
      total={total ?? 0}
      onPageChange={(page) => onPageChange(page)}
      maxWidth={500}
    />
  );
};
export default PaginationComponent;
