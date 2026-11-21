import { useState } from "react";
import { useUsers } from "../../hooks/useUsers";
import "@styles/react/apps/app-users.scss";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import PaginationComponent from "../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../utility/utils/getPageItems";
import SearchInput from "../../common/components/search/SearchInput";
import { columns } from "./columns";
import ListTable from "../../common/components/tabels/ListTable";

const UsersList = () => {
  const [search, setSearch] = useState("");
  const [pageNumber, setPageNumber] = useState(1);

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
        onSearch={(value) => {
          setSearch(value);
          setPageNumber(1);
        }}
        placeholder="جستجوی کاربران..."
        delay={500}
      />

      <ListTable
        columns={columns}
        users={userListByPage}
        isPending={isPending}
      />

      <PaginationComponent
        total={pageCount}
        pageNumber={pageNumber}
        onPageChange={setPageNumber}
      />
    </div>
  );
};

export default UsersList;
