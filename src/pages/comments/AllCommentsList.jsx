import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptCourseComment,
  deleteCourseComment,
  getAllCourseComments,
} from "../../core/services/comment/comments.service";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import SearchInput from "../../common/components/search/SearchInput";
import { getAllCommentsColumns } from "./columns";
import { getPageItems } from "../../utility/utils/getPageItems";
import ListTable from "../../common/components/tabels/ListTable";
import PaginationComponent from "../../common/components/pagination/PaginationComponent";
import ShowDetailInfoCommentModal from "../../common/components/comment-modal/ShowDetailInfoCommentModal";
import toast from "react-hot-toast";

const AllCommentsList = () => {
  const { data: comments, isPending } = useQuery({
    queryKey: ["comments", "list"],
    queryFn: getAllCourseComments,
    select: (response) => response.data.comments,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  const queryClient = useQueryClient();
  const { mutate: acceptComment, isPending: isAcceptPending } = useMutation({
    mutationFn: acceptCourseComment,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "دیدگاه تأیید شد");

      queryClient.invalidateQueries({
        queryKey: ["course", "comments"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["comments", "list"],
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "تأیید دیدگاه ناموفق بود");
    },
  });

  const { mutate: deleteComment, isPending: isDeletePending } = useMutation({
    mutationFn: deleteCourseComment,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "دیدگاه حذف شد");

      queryClient.invalidateQueries({
        queryKey: ["course", "comments"],
      });

      await queryClient.invalidateQueries({
        queryKey: ["comments", "list"],
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "حذف دیدگاه ناموفق بود");
    },
  });

  const [selectedComment, setSelectedComment] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const columns = getAllCommentsColumns(
    setSelectedComment,
    setShowModal,
    acceptComment,
    deleteComment,
    isAcceptPending,
    isDeletePending,
  );

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredComments = comments?.filter(
    (el) =>
      el.author?.toLowerCase().includes(query) ||
      el.courseTitle?.toLowerCase().includes(query) ||
      el.title?.toLowerCase().includes(query) ||
      el.describe?.toLowerCase().includes(query) ||
      (el.accept ? "تأیید شده" : "تأیید نشده").includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredComments?.length / 10);
  const ListByPage = getPageItems({
    list: filteredComments,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs title="مدیریت دیدگاه‌ها" data={[{ title: "دیدگاه‌ها" }]} />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی دیدگاه‌ها..."
        delay={500}
      />

      <ListTable
        columns={columns}
        data={ListByPage ?? []}
        isPending={isPending}
      />
      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />

      <ShowDetailInfoCommentModal
        open={showModal}
        toggle={() => setShowModal((prev) => !prev)}
        comment={selectedComment}
        courseTitle={selectedComment?.courseTitle}
        commentTitle={selectedComment?.title}
        describe={selectedComment?.describe}
        insertDate={selectedComment?.insertDate}
        accept={selectedComment?.accept}
        likeCount={selectedComment?.likeCount}
        disslikeCount={selectedComment?.disslikeCount}
        replyCount={selectedComment?.replyCount}
      />
    </>
  );
};

export default AllCommentsList;
