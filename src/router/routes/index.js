// ** React Imports
import { Fragment, lazy } from "react";
import { Navigate } from "react-router-dom";
// ** Layouts
import BlankLayout from "@layouts/BlankLayout";
import VerticalLayout from "@src/layouts/VerticalLayout";
import HorizontalLayout from "@src/layouts/HorizontalLayout";
import LayoutWrapper from "@src/@core/layouts/components/layout-wrapper";

// ** Route Components
import PublicRoute from "@components/routes/PublicRoute";

// ** Utils
import { isObjEmpty } from "@utils";
import PrivateRoute from "../../@core/components/routes/PrivateRoute";
import CourseListPage from "../../pages/courses/course-list/CourseListPage";
import CourseDetailPage from "../../pages/courses/course-details/CourseDetailPage";
import BlogsPageList from "../../pages/blogs/blogs-list/BlogsPageList";
import BlogDetailPage from "../../pages/blogs/blog-details/BlogDetailPage";
import TechnologyManagement from "../../pages/courses/technology/TechnologyManagement";
import CourseLevelManagement from "../../pages/courses/course-level/CourseLevelManagement";
import CourseStatusManagement from "../../pages/courses/course-status/CourseStatusManagement";
import DepartmentManagement from "../../pages/courses/department/DepartmentManagement";
import AllCommentsList from "../../pages/comments/AllCommentsList";
import ClassRoomPage from "../../pages/courses/class-room/ClassRoomPage";
import EditCoursePage from "../../pages/courses/course-update-create/edit-course/EditCoursePage";
import CreateCoursePage from "../../pages/courses/course-update-create/create-course/CreateCoursePage";
import CreateBlogPage from "../../pages/blogs/blog-update-create/create-blog/CreateBlogPage";
import EditBlogPage from "../../pages/blogs/blog-update-create/edit-blog/EditBlogPage";
import TermManagement from "../../pages/courses/term/TermManagement";
import BuildingsPage from "../../pages/buildings/BuildingsPage";

const getLayout = {
  blank: <BlankLayout />,
  vertical: <VerticalLayout />,
  horizontal: <HorizontalLayout />,
};

// ** Document title
const TemplateTitle = "%s - Vuexy React Admin Template";

// ** Default Route
const DefaultRoute = "/dashboard";

const Dashboard = lazy(() => import("../../pages/dashboard/Dashboard"));
const UsersList = lazy(() => import("../../pages/users/UsersLIst"));
const UserDetailsPage = lazy(() =>
  import("../../pages/userDetails/userDetailsPage"),
);
const Login = lazy(() => import("../../pages/Login"));
const Register = lazy(() => import("../../pages/Register"));
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const Error = lazy(() => import("../../pages/Error"));
const Sample = lazy(() => import("../../pages/Sample"));

// ** Merge Routes
const Routes = [
  {
    path: "/",
    index: true,
    element: <Navigate replace to={DefaultRoute} />,
  },
  {
    path: "/dashboard",
    element: <Dashboard />,
  },
  {
    path: "/sample",
    element: <Sample />,
  },
  {
    path: "/users",
    element: <UsersList />,
  },
  {
    path: "/users/details/:id",
    element: <UserDetailsPage />,
  },
  {
    path: "/courses",
    element: <Navigate to="/courses/list" replace />,
  },
  {
    path: "/courses/list",
    element: <CourseListPage />,
  },
  {
    path: "/courses/details/:id",
    element: <CourseDetailPage />,
  },
  {
    path: "/courses/create",
    element: <CreateCoursePage />,
  },
  {
    path: "/courses/edit/:id",
    element: <EditCoursePage />,
  },
  {
    path: "/courses/technology",
    element: <TechnologyManagement />,
  },
  {
    path: "/courses/level",
    element: <CourseLevelManagement />,
  },
  {
    path: "/courses/status",
    element: <CourseStatusManagement />,
  },
  {
    path: "/courses/department",
    element: <DepartmentManagement />,
  },
  {
    path: "/courses/classroom",
    element: <ClassRoomPage />,
  },
  {
    path: "/courses/term",
    element: <TermManagement />,
  },
  {
    path: "/blogs",
    element: <Navigate to="/blogs/list" replace />,
  },
  {
    path: "/blogs/list",
    element: <BlogsPageList />,
  },
  {
    path: "/blogs/details/:id",
    element: <BlogDetailPage />,
  },
  {
    path: "/blogs/create",
    element: <CreateBlogPage />,
  },
  {
    path: "/blogs/edit/:id",
    element: <EditBlogPage />,
  },
  {
    path: "/comments",
    element: <AllCommentsList />,
  },
  {
    path: "/buildings",
    element: <BuildingsPage />,
  },  
  {
    path: "/login",
    element: <Login />,
    meta: {
      layout: "blank",
      restricted: true,
    },
  },
  {
    path: "/register",
    element: <Register />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/forgot-password",
    element: <ForgotPassword />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "/error",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
  {
    path: "*",
    element: <Error />,
    meta: {
      layout: "blank",
    },
  },
];

const getRouteMeta = (route) => {
  if (isObjEmpty(route.element.props)) {
    if (route.meta) {
      return { routeMeta: route.meta };
    } else {
      return {};
    }
  }
};

// ** Return Filtered Array of Routes & Paths
const MergeLayoutRoutes = (layout, defaultLayout) => {
  const LayoutRoutes = [];

  if (Routes) {
    Routes.filter((route) => {
      let isBlank = false;
      // ** Checks if Route layout or Default layout matches current layout
      if (
        (route.meta && route.meta.layout && route.meta.layout === layout) ||
        ((route.meta === undefined || route.meta.layout === undefined) &&
          defaultLayout === layout)
      ) {
        const RouteTag = PublicRoute;

        // ** Check for public or private route
        if (route.meta) {
          route.meta.layout === "blank" ? (isBlank = true) : (isBlank = false);
        }
        if (route.element) {
          const Wrapper =
            // eslint-disable-next-line multiline-ternary
            isObjEmpty(route.element.props) && isBlank === false
              ? // eslint-disable-next-line multiline-ternary
                LayoutWrapper
              : Fragment;

          let element = route.element;

          if (element) {
            const Wrapper =
              isObjEmpty(element.props) && !isBlank ? LayoutWrapper : Fragment;

            element = (
              <Wrapper {...(!isBlank ? getRouteMeta(route) : {})}>
                <RouteTag route={route}>{element}</RouteTag>
              </Wrapper>
            );
          }

          LayoutRoutes.push({ ...route, element });
        }

        // Push route to LayoutRoutes
        LayoutRoutes.push(route);
      }
      return LayoutRoutes;
    });
  }
  return LayoutRoutes;
};

const getRoutes = (layout) => {
  const defaultLayout = layout || "vertical";
  const layouts = ["vertical", "horizontal", "blank"];

  const AllRoutes = [];

  layouts.forEach((layoutItem) => {
    const LayoutRoutes = MergeLayoutRoutes(layoutItem, defaultLayout);

    AllRoutes.push({
      path: "/",
      element:
        layoutItem === "blank" ? (
          getLayout[layoutItem] || getLayout[defaultLayout]
        ) : (
          <PrivateRoute>
            {getLayout[layoutItem] || getLayout[defaultLayout]}
          </PrivateRoute>
        ),
      children: LayoutRoutes,
    });
  });
  return AllRoutes;
};

export { DefaultRoute, TemplateTitle, Routes, getRoutes };
