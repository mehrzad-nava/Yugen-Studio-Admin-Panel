import { BookOpen } from "react-feather";
import { Badge, Card, CardBody, CardImg, Col, Row } from "reactstrap";

const SideCardInfo = ({
  courseImage,
  title,
  isActive,
  userName,
  rowCubeData,
  detailSectionTitle,
  detailSectionData,
}) => {
  return (
    <>
      <Card className="overflow-hidden">
        <div className="position-relative">
          {courseImage ? (
            <CardImg
              top
              src={courseImage}
              alt={title}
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
            color={isActive ? "success" : "danger"}
            className="position-absolute top-0 start-0 m-1"
            pill
          >
            {isActive ? "فعال" : "غیرفعال"}
          </Badge>
        </div>

        <CardBody>
          <h4 className="text-dark fw-bolder mb-25">{title}</h4>
          <span>{userName}</span>
        </CardBody>
      </Card>

      <Row className="mt-2 g-1">
        {rowCubeData &&
          rowCubeData.map((el, index) => {
            const { Icon, title, content } = el;
            return (
              <Col xs={el.colxs ?? 4} key={index}>
                <Card className="border rounded text-center p-1">
                  <Icon
                    size={20}
                    className="text-muted mb-50 d-flex justify-content-center w-100"
                  />
                  <h6 className="text-muted mb-50">{title}</h6>
                  <h4 className="fw-bolder mb-0">{content}</h4>
                </Card>
              </Col>
            );
          })}
      </Row>

      <Card>
        <CardBody>
          <h4 className="fw-bolder border-bottom pb-1 mb-2">
            {detailSectionTitle ?? "جزئیات"}
          </h4>

          {detailSectionData &&
            detailSectionData.map((el, index) => {
              return (
                <div
                  key={index}
                  className="d-flex justify-content-between align-items-center mb-1 text-dark"
                >
                  <span>{el.name} :</span>
                  <span className="fw-bolder">
                    {el.data !== null && el.data !== undefined && el.data !== ""
                      ? el.data
                      : el.empty ?? "نامشخص"}
                  </span>
                </div>
              );
            })}
        </CardBody>
      </Card>
    </>
  );
};
export default SideCardInfo;
