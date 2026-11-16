import { Row, Col, Spinner, Card, CardBody, Alert } from "reactstrap";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
import { BookOpen, CreditCard, UserCheck, Users } from "react-feather";
import { useUsers } from "../../hooks/useUsers";
import { useTeachers } from "../../hooks/useTeachers";
import { useCourses } from "../../hooks/useCourses";
import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "../../core/services/dashboard/dashboard.service";
import { formatPrice } from "../../utility/utils/formatPrice";
import UserStats from "./components/UserStats";
import UserRolesPieChart from "./components/UserRolesPieChart";
import ReserveStats from "./components/ReserveStats";
import CourseStats from "./components/CourseStats";
import ChartLoading from "./components/ChartLoading";
import { useTranslation } from "react-i18next";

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

  const adminRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 1 });
  const teacherRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 2 });
  const studentRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 3 });
  const superAdminRole = useUsers({ PageNumber: 1, RowsOfPage: 1, roleId: 10 });

  const roleQueries = [adminRole, teacherRole, studentRole, superAdminRole];

  const isRolesPending = roleQueries.some((query) => query.isPending);
  const isRolesError = roleQueries.some((query) => query.isError);

  const roleSeries = roleQueries.map((query) => query.data?.totalCount ?? 0);

  const queries = [users, teachers, courses, dashboardQuery];

  // const isPending = queries.some((query) => query.isPending);
  // const isError = queries.some((query) => query.isError);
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
          <UserStats series={[100, 42]} />
        </Col>
        <Col xs={12} lg={6}>
          {isRolesPending ? (
            <ChartLoading />
          ) : isRolesError ? (
            <Alert color="danger">{t("Error fetching data")}</Alert>
          ) : (
            <UserRolesPieChart series={roleSeries} />
          )}
        </Col>
      </Row>
      <Row>
        <Col xs={12} lg={6}>
          {courses.isPending ? (
            <ChartLoading />
          ) : courses.isError ? (
            <Alert color="danger">{t("Error fetching courses")}</Alert>
          ) : (
            <CourseStats
              series={courseSeries}
              totalCount={courses.data?.totalCount}
            />
          )}
        </Col>
        <Col xs={12} lg={6}>
          {dashboardQuery.isPending ? (
            <ChartLoading />
          ) : dashboardQuery.isError ? (
            <Alert color="danger">{t("Error fetching reservations")}</Alert>
          ) : (
            <ReserveStats data={dashboardQuery.data} />
          )}
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
