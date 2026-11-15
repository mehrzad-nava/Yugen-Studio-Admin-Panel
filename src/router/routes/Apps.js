import { lazy } from "react";
const UserList = lazy(() => import("../../common/components/userList"));

const AppRoutes = [
  {
    element: <UserList />,
    path: "/users/list",
  },
];
