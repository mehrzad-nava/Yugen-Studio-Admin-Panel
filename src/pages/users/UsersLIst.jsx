import React, { useState } from "react";
import { useUsers } from "../../hooks/useUsers";
import UsersTable from "./UsersTable";

import "@styles/react/apps/app-users.scss";
import { Breadcrumb, BreadcrumbItem, Input } from "reactstrap";
import { Link } from "react-router-dom";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import { useFilterParams } from "../../hooks/useFilterParams";
// import ResponsivePaginationComponent from "react-responsive-pagination";
import PaginationComponent from "../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../utility/utils/getPageItems";
import SearchInput from "../../common/components/search/SearchInput";

const UsersList = () => {
  const { get } = useFilterParams();
  const [search, setSearch] = useState("");

  const pageNumber = Number(get("PageNumber")) || 1;
  const rowsOfPage = 10;

  const { data: users, isPending } = useUsers({
    PageNumber: 1,
    RowsOfPage: 1000,
  });

  const allUsers = users?.listUser ?? [];
  const filteredUsers = allUsers.filter((user) => {
    const fullName = `${user.fName ?? ""} ${user.lName ?? ""}`;

    return (
      fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.gmail?.toLowerCase().includes(search.toLowerCase()) ||
      user.phoneNumber?.includes(search) ||
      String(user.id).includes(search)
    );
  });

  const userListByPage = getPageItems({
    list: filteredUsers,
    pageNumber,
    rowsOfPage,
  });

  const pageCount = Math.ceil(filteredUsers.length / rowsOfPage);

  return (
    <div className="app-user-list">
      <BreadCrumbs title="مدیریت کاربران" data={[{ title: "کاربران" }]} />

      <SearchInput
        onSearch={setSearch}
        placeholder="جستجوی کاربران..."
        delay={500}
      />

      <UsersTable users={userListByPage} isPending={isPending} />

      <PaginationComponent total={pageCount} pageNumber={pageNumber} />
    </div>
  );
};

export default UsersList;
