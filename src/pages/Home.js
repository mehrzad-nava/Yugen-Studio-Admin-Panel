import { Row, Col } from "reactstrap";

import StatsHorizontal from "@components/widgets/stats/StatsHorizontal";
import { BookOpen, CreditCard, UserCheck, Users } from "react-feather";
import { useUsers } from "../hooks/useUsers";
import { useTeachers } from "../hooks/useTeachers";
import { useCourses } from "../hooks/useCourses";
import { useQuery } from "@tanstack/react-query";
import { getDashboardData } from "../core/services/dashboard/dashboard.service";
import { formatPrice } from "../utility/utils/formatPrice";

const Dashboard = () => {
  const users = useUsers();
  const teachers = useTeachers();
  const courses = useCourses();
  const dashboardQuery = useQuery({
    queryFn: getDashboardData,
    queryKey: ["dashboard", "details"],
    select: (response) => response.data,
  });

  const queries = [users, teachers, courses, dashboardQuery];

  const isPending = queries.some((query) => query.isPending);
  const isError = queries.some((query) => query.isError);
  const dataLoaded = queries.every((query) => query.isSuccess);

  const totalUsers = users.data?.totalCount ?? 0;
  const totalTeachers = teachers.data?.length ?? 0;
  const totalCourses = courses.data?.totalCount ?? 0;
  const allPayments = dashboardQuery.data?.allPaymentCost;

  return (
    <div>
      <Row>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="primary"
            statTitle="تعداد کاربران"
            icon={<Users size={20} />}
            renderStats={
              <h3 className="fw-bold mb-75">{dataLoaded && totalUsers}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="success"
            statTitle="تعداد اساتید"
            icon={<UserCheck size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{dataLoaded && totalTeachers}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="info"
            statTitle="تعداد دوره ها"
            icon={<BookOpen size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{dataLoaded && totalCourses}</h3>
            }
          />
        </Col>
        <Col lg="3" sm="6">
          <StatsHorizontal
            color="warning"
            statTitle="مجموع پرداختی ها"
            icon={<CreditCard size={20} />}
            renderStats={
              <h3 className="fw-bolder mb-75">{dataLoaded && formatPrice(allPayments)}</h3>
            }
          />
        </Col>
      </Row>
    </div>
  );
};

export default Dashboard;
