import { useQuery } from "@tanstack/react-query";
import { getAllBlogCategories } from "../../../core/services/blogs/blogs.service";
import BreadCrumbs from "../../../@core/components/breadcrumbs";
import { useState } from "react";
import { getBlogCategoryColumns } from "./columns";
import { getPageItems } from "../../../utility/utils/getPageItems";
import { Col, Row } from "reactstrap";
import BlogCategorySideCard from "./components/BlogCategorySideCard";
import ListTable from "../../../common/components/tabels/ListTable";
import SearchInput from "../../../common/components/search/SearchInput";
import PaginationComponent from "../../../common/components/pagination/PaginationComponent";
import AddBlogCategoryModal from "./components/modal-form/AddBlogCategoryModal";
import EditBlogCategoryModal from "./components/modal-form/EditBlogCategoryModal";

const BlogCategoriesPage = () => {
  const { data: categories, isPending } = useQuery({
    queryKey: ["blog", "categories"],
    queryFn: getAllBlogCategories,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 15,
  });

  console.log(categories);

  const [selectedCategory, setSelectedCategory] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  const columns = getBlogCategoryColumns(setSelectedCategory, setShowEditModal);

  const [search, setSearch] = useState("");
  const query = search.toLowerCase().trim();
  const filteredCategories = categories
    ?.filter(
      (el) =>
        el.categoryName?.toLowerCase().includes(query) ||
        el.googleTitle?.toLowerCase().includes(query),
    )
    .sort((a, b) => a.id.localeCompare(b.id));

  const [pageNumber, setPageNumber] = useState(1);
  const pageCount = Math.ceil((filteredCategories?.length ?? 0) / 10);
  const listByPage = getPageItems({
    list: filteredCategories ?? [],
    pageNumber,
    rowsOfPage: 10,
  });

  return (
    <>
      <BreadCrumbs
        title="مدیریت اخبار"
        data={[{ title: "اخبار" }, { title: "دسته بندی" }]}
      />

      <SearchInput
        placeholder="جستجوی دسته‌بندی..."
        delay={500}
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
      />

      <Row>
        <Col xl={3} lg={4} xs={12}>
          <BlogCategorySideCard
            total={categories?.length}
            onAdd={() => setShowAddModal(true)}
          />
        </Col>

        <Col xl={9} lg={8} xs={12}>
          <ListTable
            columns={columns}
            data={listByPage}
            isPending={isPending}
          />

          <PaginationComponent
            total={pageCount}
            pageNumber={pageNumber}
            onPageChange={setPageNumber}
          />
        </Col>
      </Row>

      <AddBlogCategoryModal
        open={showAddModal}
        toggle={() => setShowAddModal(false)}
      />

      <EditBlogCategoryModal
        open={showEditModal}
        toggle={() => setShowEditModal(false)}
        category={selectedCategory}
      />
    </>
  );
};
export default BlogCategoriesPage;
