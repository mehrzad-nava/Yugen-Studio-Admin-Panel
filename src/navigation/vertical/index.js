import {
  BookOpen,
  Calendar,
  Circle,
  Home,
  Layers,
  MessageSquare,
  User,
} from "react-feather";

export default [
  {
    id: "dashboard",
    title: "Dashboard",
    icon: <Home size={20} />,
    navLink: "/dashboard",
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
      {
        id: "courseTechnologyPage",
        title: "تکنولوژی‌ها",
        icon: <Circle size={12} />,
        navLink: "/courses/technology",
      },
      {
        id: "courselevelPage",
        title: "سطح دور‌ها",
        icon: <Circle size={12} />,
        navLink: "/courses/level",
      },
      {
        id: "courseStatusPage",
        title: "وضعیت دور‌ها",
        icon: <Circle size={12} />,
        navLink: "/courses/status",
      },
      {
        id: "courseDepartmentPage",
        title: "مدیریت دپارتمان",
        icon: <Circle size={12} />,
        navLink: "/courses/department",
      },
      {
        id: "courseClassPage",
        title: "مدیریت کلاس‌ها",
        icon: <Circle size={12} />,
        navLink: "/courses/classroom",
      },
      {
        id: "courseTermPage",
        title: "مدیریت ترم‌ها",
        icon: <Circle size={12} />,
        navLink: "/courses/term",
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
    title: "مدریت بلاگ‌ها",
    icon: <BookOpen size={20} />,
    children: [
      {
        id: "blogListPage",
        title: "Blog List",
        icon: <Circle size={12} />,
        navLink: "/blogs/list",
      },
      {
        id: "blogCreatePage",
        title: "Create New Blog",
        icon: <Circle size={12} />,
        navLink: "/blogs/create",
      },
    ],
  },
  {
    id: "scheduleManagement",
    title: "مدیریت بازه زمانی",
    icon: <Calendar size={20} />,
    children: [
      {
        id: "adminSchedule",
        title: "بازه زمانی ادمین",
        icon: <Circle size={12} />,
        navLink: "/schedule/admin",
      },
      {
        id: "teacherSchedule",
        title: "بازه زمانی استاد",
        icon: <Circle size={12} />,
        navLink: "/schedule/teacher",
        allowedRoles: ["teacher", "admin", "superadmin"],
      },
      {
        id: "studentSchedule",
        title: "بازه زمانی دانشجو",
        icon: <Circle size={12} />,
        navLink: "/schedule/student",
      },
    ],
  },
  {
    id: "usersPage",
    title: "Users",
    icon: <User size={20} />,
    navLink: "/users",
  },
  {
    id: "commentsPage",
    title: "Comments",
    icon: <MessageSquare size={20} />,
    navLink: "/comments",
  },
  {
    id: "buildingsPage",
    title: "ساختمان‌ها",
    icon: <Layers size={20} />,
    navLink: "/buildings",
  },
];
