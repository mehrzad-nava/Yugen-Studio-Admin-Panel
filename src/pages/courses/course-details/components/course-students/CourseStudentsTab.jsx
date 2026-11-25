import { useQuery } from "@tanstack/react-query";
import { getCourseUserList } from "../../../../../core/services/course/course.service";
import SearchInput from "../../../../../common/components/search/SearchInput";
import { getPageItems } from "../../../../../utility/utils/getPageItems";
import { useState } from "react";
import ListTable from "../../../../../common/components/tabels/ListTable";
import { courseStudentsColumns } from "./columns";
import PaginationComponent from "../../../../../common/components/pagination/PaginationComponent";

const CourseStudentsTab = ({ courseId }) => {
  const { data: students, isPending } = useQuery({
    queryKey: ["course", "students", courseId],
    queryFn: () => getCourseUserList(courseId),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    enabled: !!courseId,
  });

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredStudents = students?.filter(
    (el) =>
      `${el.fName ?? ""} ${el.lName ?? ""}`.toLowerCase().includes(query) ||
      el.gmail?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredStudents?.length ?? 0) / 10);
  const ListByPage = getPageItems({
    list: filteredStudents ?? [],
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی دانشجویان..."
        delay={500}
      />

      <ListTable
        columns={courseStudentsColumns}
        data={ListByPage}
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
export default CourseStudentsTab;
