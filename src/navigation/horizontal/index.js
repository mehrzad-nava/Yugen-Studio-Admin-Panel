import { BookOpen, Home, User } from "react-feather";

export default [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: <Home size={20} />,
    navLink: "/dashboard",
  },
  {
    id: "usersPage",
    title: "Users",
    icon: <User size={20} />,
    navLink: "/users",
  },
  {
    id: "coursePage",
    title: "Courses",
    icon: <BookOpen size={20} />,
    navLink: "/courses",
  },
];
