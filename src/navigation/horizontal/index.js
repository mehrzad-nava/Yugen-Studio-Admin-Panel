import {  Home, User } from "react-feather";

export default [
  {
    id: "home",
    title: "Home",
    icon: <Home size={20} />,
    navLink: "/home",
  },
  {
    id: "usersPage",
    title: "Users",
    icon: <User size={20} />,
    navLink: "/users",
  },
];
