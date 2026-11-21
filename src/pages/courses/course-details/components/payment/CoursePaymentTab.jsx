import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getCoursePayments } from "../../../../../core/services/course/course.service";
import { useState } from "react";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import { columns } from "./columns";

const CoursePaymentTab = () => {
  const { id } = useParams();

  const { data: payments, isPending } = useQuery({
    queryKey: ["course", "payments", id],
    queryFn: () => getCoursePayments(id),
    select: (response) => response.data,
    enabled: !!id,
  });

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(payments?.length / 10);
  const ListByPage = getPageItems({
    list: payments,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <ListTable
        columns={columns}
        users={ListByPage}
        isPending={isPending}
      />
      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />
    </>
  );
};
export default CoursePaymentTab;
