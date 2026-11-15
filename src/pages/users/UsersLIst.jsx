import { useUsers } from "../../hooks/useUsers";
import UsersTable from "./UsersTable";

import "@styles/react/apps/app-users.scss";

const UsersList = () => {
  const {
    data: users,
    isPending,
    isError,
    isPlaceholderData,
  } = useUsers({
    PageNumber: 1,
    RowsOfPage: 100,
    SortingCol: "DESC",
    SortType: "InsertDate",
    // roleId: "3",
  });

  return (
    <div className="app-user-list">
      <h3 className="mb-2">مدیریت کاربران</h3>

      <UsersTable users={users?.data.listUser} isPending={isPending} />
    </div>
  );
};

export default UsersList;
