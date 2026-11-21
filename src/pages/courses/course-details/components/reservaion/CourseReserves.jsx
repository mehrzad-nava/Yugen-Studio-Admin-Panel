import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCourseReserves } from "../../../../../core/services/course/course.service";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import { useCourseReserveColumns } from "./columns";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import { useState } from "react";

const CourseReserves = () => {
  const { id } = useParams();

  const { data: reserves, isPending } = useQuery({
    queryKey: ["course", "reserves", id],
    queryFn: () => getCourseReserves(id),
    select: (response) => response.data,
    enabled: !!id,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const { columns } = useCourseReserveColumns();

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(reserves?.length / 10);
  const ListByPage = getPageItems({
    list: reserves,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });
  return (
    <>
      <ListTable columns={columns} users={ListByPage} isPending={isPending} />
      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />
    </>
  );
};
export default CourseReserves;
