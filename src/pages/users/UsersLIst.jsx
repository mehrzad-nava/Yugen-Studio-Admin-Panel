import { useState } from "react";
import { useUsers } from "../../hooks/useUsers";
import "@styles/react/apps/app-users.scss";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import PaginationComponent from "../../common/components/pagination/PaginationComponent";
import { getPageItems } from "../../utility/utils/getPageItems";
import SearchInput from "../../common/components/search/SearchInput";
import ListTable from "../../common/components/tabels/ListTable";
// import { getCourseGroupColumns } from "../courses/course-details/components/course-group/columns";
import { getUserColumns } from "./columns";
import UserRoleModal from "./components/UserRoleModal";

const UsersList = () => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const columns = getUserColumns(setSelectedUser, setShowRoleModal);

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

  const roleOptions =
    users?.roles?.map((role) => ({
      label: role.name,
      value: role.id,
    })) ?? [];

  return (
    <>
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
          data={userListByPage}
          isPending={isPending}
        />

        <PaginationComponent
          total={pageCount}
          pageNumber={pageNumber}
          onPageChange={setPageNumber}
        />
      </div>

      <UserRoleModal
        open={showRoleModal}
        toggle={() => setShowRoleModal(false)}
        user={selectedUser}
        roleOptions={roleOptions}
      />
    </>
  );
};

export default UsersList;
