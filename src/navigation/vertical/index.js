import { BookOpen, Circle, Home, User } from "react-feather";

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
    title: "Course Management",
    icon: <BookOpen size={20} />,
    children: [
      {
        id: "corseListPage",
        title: "Course List",
        icon: <Circle size={12} />,
        navLink: "/courses/list",
      },
      {
        id: "courseCreatePage",
        title: "Create New Course",
        icon: <Circle size={12} />,
        navLink: "/courses/create",
      },
    ],
  },
  {
    id: "blogsPage",
    title: "مدریت اخبار",
    icon: <BookOpen size={20} />,
    children: [
      {
        id: "blogListPage",
        title: "List",
        icon: <Circle size={12} />,
        navLink: "/blogs/list",
      },
    ],
  },
];
