import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { getTicketColumns } from "./getTicketColumns";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import SearchInput from "../../../common/components/search/SearchInput";
import { acceptTicket } from "../../../core/services/tickets/ticket.service";
import toast from "react-hot-toast";

const TicketsListSection = ({ type, fetchTickets }) => {
  const rowsOfPage = 10;
  const {
    data: tickets,
    isLoading,
    refetch,
  } = useQuery({
    queryKey: ["ticket", type],
    queryFn: () =>
      fetchTickets({
        pageNumber: 0,
        perPage: 1000,
      }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  const [search, setSearch] = useState("");
  const filteredTickets = (tickets ?? []).filter((ticket) =>
    ticket.problem?.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const [pageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredTickets.length / rowsOfPage);
  const ticketsListByPage = getPageItems({
    list: filteredTickets,
    pageNumber,
    rowsOfPage,
  });

  const queryClient = useQueryClient();
  const { mutate: accept, isPending: isAcceptPending } = useMutation({
    mutationFn: acceptTicket,
    onSuccess: () => {
      toast.success("تیکت با موفقیت پذیرفته شد");

      return queryClient.invalidateQueries({
        queryKey: ["ticket"],
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "پذیرش تیکت ناموفق بود");
    },
  });

  const columns = getTicketColumns({ type, accept, isAcceptPending });

  return (
    <>
      <div className="d-flex align-items-center justify-content-between">
        <SearchInput
          onSearch={(value) => {
            setSearch(value);
            setPageNumber(1);
          }}
        />
        <span className="">تعداد تیکت‌ها: {filteredTickets.length}</span>
      </div>
      <ListTable
        columns={columns}
        data={ticketsListByPage}
        isPending={isLoading}
      />

      <PaginationComponent
        total={pageCount}
        pageNumber={pageNumber}
        onPageChange={setPageNumber}
      />
    </>
  );
};
export default TicketsListSection;
