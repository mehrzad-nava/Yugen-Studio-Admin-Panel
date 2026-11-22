import { useState } from "react";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import SearchInput from "../../../common/components/search/SearchInput";
import { columns } from "./columns";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { useQuery } from "@tanstack/react-query";
import { courseList } from "../../../core/services/course/course.service";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { dateConversion } from "../../../utility/utils/dateConversion";

const CourseListPage = () => {
  const RowsOfPage = 10;

  const { data: courses, isPending } = useQuery({
    queryKey: ["courses", "list"],
    queryFn: () =>
      courseList({
        PageNumber: 1,
        RowsOfPage: 1000,
      }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 15,
  });

  const coursesList = courses?.courseDtos ?? [];

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredCourses = coursesList.filter(
    (course) =>
      course?.title?.toLowerCase().includes(query) ||
      course?.fullName?.toLowerCase().includes(query) ||
      (course?.isActive ? "درحال برگزاری" : "به اتمام رسیده").includes(query) ||
      dateConversion(course.startTime, "long").includes(query) ||
      dateConversion(course.endTime, "long").includes(query) ||
      String(course?.cost).startsWith(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredCourses.length / RowsOfPage);
  const courseListByPage = getPageItems({
    list: filteredCourses,
    pageNumber: PageNumber,
    rowsOfPage: RowsOfPage,
  });

  return (
    <div className="app-user-list">
      <BreadCrumbs
        title="مدیریت دوره ها"
        data={[{ title: "دوره ها" }, { title: "لیست دوره ها" }]}
      />
      <SearchInput
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی دوره ها..."
        delay={500}
      />
      <ListTable
        columns={columns}
        data={courseListByPage}
        isPending={isPending}
      />
      <PaginationComponent
        total={pageCount}
        pageNumber={PageNumber}
        onPageChange={setPageNumber}
      />
    </div>
  );
};
export default CourseListPage;
