import { useParams } from "react-router-dom";
import { getCourseCommnets } from "../../../../../core/services/comment/comments.service";
import { useMutation, useQuery } from "@tanstack/react-query";
import ListTable from "../../../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import { useCommentCourseTable } from "./hook/colums";
import { useState } from "react";
import { getPageItems } from "../../../../../utility/utils/getPageItems";

const CourseComments = () => {
  const { id } = useParams();

  const { columns, detailCommentModal } = useCommentCourseTable(id);

  const { data: comments, isPending } = useQuery({
    queryKey: ["course", "comments", id],
    queryFn: () => getCourseCommnets(id),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(comments?.length / 10);
  const ListByPage = getPageItems({
    list: comments,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });
  return (
    <>
      <ListTable
        columns={columns}
        users={ListByPage ?? []}
        isPending={isPending}
      />

      {detailCommentModal}

      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />
    </>
  );
};
export default CourseComments;
