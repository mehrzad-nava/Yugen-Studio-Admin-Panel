import { Row, Col, Spinner, Card, CardBody, Alert } from "reactstrap";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
import { BookOpen, CreditCard, UserCheck, Users } from "react-feather";
import { useUsers } from "../../hooks/useUsers";
import { useTeachers } from "../../hooks/useTeachers";
import { useCourses } from "../../hooks/useCourses";
import { useQuery } from "@tanstack/react-query";
import {
  getDashboardData,
  getTechnologyReport,
} from "../../core/services/dashboard/dashboard.service";
import { formatPrice } from "../../utility/utils/formatPrice";
import UserStats from "./components/UserStats";
import UserRolesPieChart from "./components/UserRolesPieChart";
import ReserveStats from "./components/ReserveStats";
import CourseStats from "./components/CourseStats";
import ChartLoading from "./components/ChartLoading";
import { useTranslation } from "react-i18next";
import TechColumnChart from "./components/TechColumnChart";
import { useContext } from "react";
import { useSelector } from "react-redux";
import { ThemeColors } from "../../utility/context/ThemeColors";
import ChartError from "./components/ChartError";

const Dashboard = () => {
  const { t } = useTranslation();
  const users = useUsers();
  const teachers = useTeachers();
  const courses = useCourses();
  const dashboardQuery = useQuery({
    queryFn: getDashboardData,
    queryKey: ["dashboard", "details"],
    select: (response) => response.data,
  });

  const technologyQuery = useQuery({
    queryFn: getTechnologyReport,
    queryKey: ["dashboard", "technology"],
    select: (response) => response.data,
  });

  const adminRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 1 });
  const teacherRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 2 });
  const studentRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 3 });
  const superAdminRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 10 });

  const roleQueries = [adminRole, teacherRole, studentRole, superAdminRole];

  const isRolesPending = roleQueries.some((query) => query.isPending);
  const isRolesError = roleQueries.some((query) => query.isError);

  const roleSeries = roleQueries.map((query) => query.data?.totalCount ?? 0);

  const queries = [users, teachers, courses, dashboardQuery];
  const dataLoaded = queries.every((query) => query.isSuccess);

  const totalUsers = users.data?.totalCount ?? 0;
  const totalTeachers = teachers.data?.length ?? 0;
  const totalCourses = courses.data?.totalCount ?? 0;
  const allPayments = dashboardQuery.data?.allPaymentCost;

  const courseList = courses.data?.courseDtos ?? [];

  const activeCourses = courseList.filter(
    (course) => course.isActive && !course.isExpire && !course.isDelete,
  ).length;

  const inactiveCourses = courseList.filter(
    (course) => !course.isActive && !course.isExpire && !course.isDelete,
  ).length;

  const expiredCourses = courseList.filter(
    (course) => course.isExpire && !course.isDelete,
  ).length;

  const courseSeries = [activeCourses, inactiveCourses, expiredCourses];

  const { colors } = useContext(ThemeColors);
  const skin = useSelector((state) => state.layout.skin);
  const isDark = skin === "dark";

  return (
    <div>
      <Row>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="primary"
            statTitle={t("Total Users")}
            icon={<Users size={20} />}
            renderStats={
              <h3 className="fw-bold mb-75">{dataLoaded && totalUsers}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="success"
            statTitle={t("Total Teachers")}
            icon={<UserCheck size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{dataLoaded && totalTeachers}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="info"
            statTitle={t("Total Courses")}
            icon={<BookOpen size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{dataLoaded && totalCourses}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="warning"
            statTitle={t("Total Payments")}
            icon={<CreditCard size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">
                {dataLoaded && formatPrice(allPayments)}
              </h3>
            }
          />
        </Col>
      </Row>
      <Row>
        <Col xs={12} lg={6}>
          <UserStats series={[100, 42]} colors={colors} isDark={isDark} />
        </Col>
        <Col xs={12} lg={6}>
          {isRolesPending ? (
            <ChartLoading />
          ) : isRolesError ? (
            <ChartError
              message={t("Error fetching user roles")}
              onRetry={() =>
                roleQueries
                  .filter((query) => query.isError)
                  .forEach((query) => query.refetch())
              }
            />
          ) : (
            <UserRolesPieChart
              series={roleSeries}
              isDark={isDark}
              colors={colors}
            />
          )}
        </Col>
      </Row>
      <Row>
        <Col xs={12} lg={6}>
          {courses.isPending ? (
            <ChartLoading />
          ) : courses.isError ? (
            <ChartError
              message={t("Error fetching courses")}
              onRetry={courses.refetch}
            />
          ) : (
            <CourseStats
              series={courseSeries}
              totalCount={courses.data?.totalCount}
              isDark={isDark}
            />
          )}
        </Col>
        <Col xs={12} lg={6}>
          {dashboardQuery.isPending ? (
            <ChartLoading />
          ) : dashboardQuery.isError ? (
            <ChartError
              message={t("Error fetching reservations")}
              onRetry={dashboardQuery.refetch}
            />
          ) : (
            <ReserveStats
              data={dashboardQuery.data}
              isDark={isDark}
              colors={colors}
            />
          )}
        </Col>
      </Row>
      <Row>
        <Col xs={12} lg={6}>
          {technologyQuery.isError ? (
            <ChartError
              message={t("Error fetching technologies")}
              onRetry={technologyQuery.refetch}
            />
          ) : (
            <TechColumnChart data={technologyQuery?.data} isDark={isDark} />
          )}
        </Col>
        <Col xs={12} lg={6}>
          {/* <TechColumnChart data={technologyQuery?.data} /> */}
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
