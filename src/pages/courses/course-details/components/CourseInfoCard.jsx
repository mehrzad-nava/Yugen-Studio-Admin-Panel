import { Fragment } from "react";
import { Card, CardBody, CardImg, Badge, Row, Col, Button } from "reactstrap";
import { BookOpen, Users, Star, ThumbsUp } from "react-feather";
import { dateConversion } from "../../../../utility/utils/dateConversion";
import { Link } from "react-router-dom";

const InfoCardBtn = ({ color, text }) => {
  return (
    <Button
      color={color}
      className="w-100"
      tag={Link}
      // to={`/courses/edit/${detail?.courseId}`}
    >
      {text}
    </Button>
  );
};

const CourseInfoCard = ({ detail }) => {
  const courseImage = detail?.tumbImageAddress || detail?.imageAddress;

  return (
    <>
      <Card className="overflow-hidden">
        <div className="position-relative">
          {courseImage ? (
            <CardImg
              top
              src={courseImage}
              alt={detail?.title}
              style={{
                height: "180px",
                objectFit: "cover",
              }}
            />
          ) : (
            <div
              className="d-flex justify-content-center align-items-center bg-light-primary"
              style={{ height: "180px" }}
            >
              <BookOpen size={60} className="text-primary" />
            </div>
          )}
          <Badge
            color={detail?.isActive ? "success" : "danger"}
            className="position-absolute top-0 start-0 m-1"
            pill
          >
            {detail?.isActive ? "فعال" : "غیرفعال"}
          </Badge>
        </div>

        <CardBody>
          <h4 className="text-dark fw-bolder mb-25">{detail?.title}</h4>
          <span>{detail?.teacherName}</span>
        </CardBody>
      </Card>

      <Row className="g-1 mb-0">
        <Col xs={4}>
          <Card className="border rounded text-center p-1">
            <Users
              size={20}
              className="text-muted mb-50 d-flex justify-content-center w-100"
            />
            <h6 className="text-muted mb-50">گروه‌های دوره</h6>
            <h4 className="fw-bolder mb-0">{detail?.courseGroupTotal ?? 0}</h4>
          </Card>
        </Col>

        <Col xs={4}>
          <Card className="border rounded text-center p-1">
            <Star
              size={20}
              className="text-muted mb-50 d-flex justify-content-center w-100"
            />
            <h6 className="text-muted mb-50">امتیاز دوره</h6>
            <h4 className="fw-bolder mb-0">
              {detail?.courseRate?.toFixed(1) ?? 0}
            </h4>
          </Card>
        </Col>

        <Col xs={4}>
          <Card className="border rounded text-center p-1">
            <ThumbsUp size={20} className="text-muted mb-50 w-100" />
            <h6 className="text-muted mb-50">لایک‌های دوره</h6>
            <h4 className="fw-bolder mb-0">{detail?.likeCount ?? 0}</h4>
          </Card>
        </Col>
      </Row>

      <Card>
        <CardBody>
          <h4 className="fw-bolder border-bottom pb-1 mb-2">جزئیات دوره</h4>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>وضعیت دوره:</span>
            <span className="fw-bolder">
              {detail?.courseStatusName || "نامشخص"}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>هزینه دوره:</span>
            <span className="fw-bolder">
              {detail?.cost?.toLocaleString() ?? "—"}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>تاریخ شروع:</span>
            <span className="fw-bolder">
              {detail?.startTime
                ? dateConversion(detail.startTime, "long")
                : "—"}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>تاریخ پایان:</span>
            <span className="fw-bolder">
              {detail?.endTime ? dateConversion(detail.endTime, "long") : "—"}
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>ظرفیت دوره:</span>
            <span className="fw-bolder">{detail?.capacity ?? 0} نفر</span>
          </div>

          <div className="d-flex justify-content-between align-items-center mb-1 text-dark">
            <span>دانشجویان ثبت‌نام‌شده:</span>
            <span className="fw-bolder">
              {detail?.courseStudent?.length ?? 0} نفر
            </span>
          </div>

          <div className="d-flex justify-content-between align-items-center text-dark">
            <span>تعداد رزروها:</span>
            <span className="fw-bolder">{detail?.reserveUserTotal ?? 0}</span>
          </div>
        </CardBody>
      </Card>

      <Card>
        <CardBody className="d-flex flex-column gap-2">
          <InfoCardBtn color="primary" text="ویرایش دوره" />
          <InfoCardBtn color="danger" text="غیرفعال" />
          <InfoCardBtn color="info" text="تکنولوژزی و دسته‌بندی" />
          <InfoCardBtn color="warning" text="وضعیت دوره" />
        </CardBody>
      </Card>
    </>
  );
};

export default CourseInfoCard;
