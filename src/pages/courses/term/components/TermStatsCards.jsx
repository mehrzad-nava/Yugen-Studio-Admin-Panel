import { Activity, Calendar, Slash } from "react-feather";
import { Card, CardBody, Col, Row } from "reactstrap";

const TermStatsCards = ({ terms }) => {
  const stats = [
    {
      title: "کل ترم‌ها",
      count: terms?.length ?? 0,
      Icon: Calendar,
      color: "primary",
    },
    {
      title: "ترم‌های منقضی نشده",
      count: terms?.filter((term) => !term.expire).length ?? 0,
      Icon: Activity,
      color: "success",
    },
    {
      title: "ترم‌های منقضی شده",
      count: terms?.filter((term) => term.expire).length ?? 0,
      Icon: Slash,
      color: "danger",
    },
  ];

  return (
    <Row>
      {stats.map(({ title, count, Icon, color }) => (
        <Col md={4} xs={12} key={title}>
          <Card>
            <CardBody className="d-flex align-items-center justify-content-between">
              <div className="text-start">
                <h2 className="fw-bolder mb-50">{count}</h2>
                <span className="text-muted">{title}</span>
              </div>

              <div className={`bg-light-${color} text-${color} rounded p-1`}>
                <Icon size={24} />
              </div>
            </CardBody>
          </Card>
        </Col>
      ))}
    </Row>
  );
};

export default TermStatsCards;
