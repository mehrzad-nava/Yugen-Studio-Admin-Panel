import {
  Book,
  MessageSquare,
  Star,
  ThumbsDown,
  ThumbsUp,
  User,
  Users,
} from "react-feather";
import { Badge, Card, CardBody, Col, Row } from "reactstrap";

const DetailsTabSection = ({ detail }) => {
  return (
    <>
      <Row>
        <Col md={3} xs={6}>
          <Card className="p-1 m-1">
            <div className="text-primary bg-light-primary rounded-circle p-1 mb-1 w-auto mx-auto">
              <MessageSquare size={20} />
            </div>

            <h4 className="fw-bolder text-dark mb-50 text-center">
              {detail?.courseCommentTotal ?? 0}
            </h4>
            <h6 className="mb-0 text-center">تعداد کامنت ها</h6>
          </Card>
        </Col>
        <Col md={3} xs={6}>
          <Card className="p-1 m-1">
            <div className="text-success bg-light-success rounded-circle p-1 mb-1 w-auto mx-auto">
              <User size={20} />
            </div>

            <h4 className="fw-bolder text-dark mb-50 text-center">
              {detail?.courseStudent?.length ?? 0}
            </h4>
            <h6 className="mb-0 text-center">تعداد دانشجویان</h6>
          </Card>
        </Col>

        <Col md={3} xs={6}>
          <Card className="p-1 m-1">
            <div className="text-warning bg-light-warning rounded-circle p-1 mb-1 w-auto mx-auto">
              <Book size={20} />
            </div>
            <h4 className="fw-bolder text-dark mb-50 text-center">
              {detail?.reserveUserTotal ?? 0}
            </h4>
            <h6 className="mb-0 text-center">تعداد رزروها</h6>
          </Card>
        </Col>

        <Col md={3} xs={6}>
          <Card className="p-1 m-1">
            <div className="text-info bg-light-info rounded-circle p-1 mb-1 w-auto mx-auto">
              <Users size={20} />
            </div>
            <h4 className="fw-bolder text-dark mb-50 text-center">
              {detail?.capacity ?? 0}
            </h4>
            <h6 className="mb-0 text-center">ظرفیت دوره</h6>
          </Card>
        </Col>
      </Row>

      <Card>
        <CardBody>
          <h4 className="fw-bolder border-bottom pb-1 mb-2">جزئیات دوره</h4>

          <h6 className="text-muted mb-2">تعامل کاربران</h6>
          <Row>
            <Col md={3} xs={6}>
              <div className="d-flex align-items-center gap-1">
                <div className="bg-light-success text-success rounded-circle p-1">
                  <ThumbsUp size={20} />
                </div>
                <div>
                  <h5 className="fw-bolder mb-25">{detail?.likeCount ?? 0}</h5>
                  <span className="text-muted">تعداد لایک‌ها</span>
                </div>
              </div>
            </Col>

            <Col md={3} xs={6}>
              <div className="d-flex align-items-center gap-1">
                <div className="bg-light-danger text-danger rounded-circle p-1">
                  <ThumbsDown size={20} />
                </div>
                <div>
                  <h5 className="fw-bolder mb-25">
                    {detail?.dissLikeCount ?? 0}
                  </h5>
                  <span className="text-muted">تعداد دیسلایک‌ها</span>
                </div>
              </div>
            </Col>

            <Col md={3} xs={6}>
              <div className="d-flex align-items-center gap-1">
                <div className="bg-light-warning text-warning rounded-circle p-1">
                  <Star size={20} />
                </div>
                <div>
                  <h5 className="fw-bolder mb-25">
                    {detail?.courseRate?.toFixed(1) ?? 0}
                  </h5>
                  <span className="text-muted">امتیاز دوره</span>
                </div>
              </div>
            </Col>

            <Col md={3} xs={6}>
              <div className="d-flex align-items-center gap-1">
                <div className="bg-light-primary text-primary rounded-circle p-1">
                  <MessageSquare size={20} />
                </div>
                <div>
                  <h5 className="fw-bolder mb-25">
                    {detail?.courseCommentTotal ?? 0}
                  </h5>
                  <span className="text-muted">تعداد کامنت‌ها</span>
                </div>
              </div>
            </Col>
          </Row>

          <hr className="my-2" />

          <h6 className="text-muted mb-1">توضیحات کوتاه</h6>
          <p className="mb-2 text-dark">{detail?.miniDescribe}</p>

          <h6 className="text-muted mb-1">توضیحات کامل دوره</h6>
          <p className="mb-0 text-dark">{detail?.describe}</p>

          <hr className="my-2" />

          <h6 className="text-muted mb-1">تکنولوژی‌های دوره</h6>
          <div className="d-flex flex-row flex-wrap gap-1">
            {detail?.courseTeches?.map((el, index) => (
              <Badge key={index} color="light-primary" className="p-75">
                {el}
              </Badge>
            ))}
          </div>

          <hr className="my-2" />

          <h6 className="text-muted mb-1">عنوان سئو</h6>
          <p className="fw-bolder mb-0">
            {detail?.googleTitle || "عنوان سئو ثبت نشده است"}
          </p>
        </CardBody>
      </Card>
    </>
  );
};
export default DetailsTabSection;
