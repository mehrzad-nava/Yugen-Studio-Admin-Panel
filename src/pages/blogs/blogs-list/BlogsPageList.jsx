import { useQuery } from "@tanstack/react-query";
import { getAdminNewsList } from "../../../core/services/blogs/blogs.service";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import ListTable from "../../../common/components/tabels/ListTable";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import { columns } from "./colums";
import { useState } from "react";
import { getPageItems } from "../../../utility/utils/getPageItems";
import SearchInput from "../../../common/components/search/SearchInput";

const BlogsPageList = () => {
  const { data: blogs = [], isPending } = useQuery({
    queryKey: ["list", "blogs"],
    queryFn: () => getAdminNewsList(),
    select: (response) => response?.data?.news,
  });

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredblogs = blogs.filter(
    (blog) =>
      blog?.title?.toLowerCase().includes(query) ||
      blog?.miniDescribe?.toLowerCase().includes(query) ||
      blog?.newsCategoryName?.toLowerCase().includes(query),
  );

  const [PageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil(filteredblogs?.length / 10);
  const blogsListByPage = getPageItems({
    list: filteredblogs,
    pageNumber: PageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت بلاگ‌ها"
        data={[{ title: "بلاگ‌ها" }, { title: "لیست بلاگ‌ها" }]}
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
        data={blogsListByPage}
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
export default BlogsPageList;
