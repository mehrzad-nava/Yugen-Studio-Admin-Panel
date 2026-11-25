import { useQuery } from "@tanstack/react-query";
import { useParams } from "react-router-dom";
import { getAdminBlogComments } from "../../../../../core/services/blogs/blogs.service";
import ListTable from "../../../../../common/components/tabels/ListTable";
import { useState } from "react";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";
import { useBlogCommentTable } from "./hook/useBlogCommentTable";
// import { useBlogCommentTable } from "./hook/useBlogCommentTable";

const BlogCommentList = () => {
  const { id } = useParams();

  const { data: comments, isPending } = useQuery({
    queryKey: ["blog", "comments", id],
    queryFn: () => getAdminBlogComments(id),
    select: (response) => response.data,
  });

  console.log(comments);

  const [PageNumber, setPageNumber] = useState(1);
  const mainComments = (comments ?? []).filter((comment) => !comment.parentId);
  const pageCount = Math.ceil(mainComments.length / 10);
  const ListByPage = getPageItems({
    list: mainComments,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  const { columns, detailCommentModal } = useBlogCommentTable();

  return (
    <>
      <ListTable columns={columns} data={ListByPage} isPending={isPending} />

      {detailCommentModal}

      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />
    </>
  );
};
export default BlogCommentList;
