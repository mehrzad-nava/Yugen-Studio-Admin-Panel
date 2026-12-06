import { Badge, Card, CardBody, Col, Row } from "reactstrap";
import EditorRenderer from "../editor-renderer/ٍEditorRenderer";

const MoreDetailTab = ({
  title,
  statsData,
  interactionData,
  miniDescribe,
  describe,
  tags,
  tagsTitle,
  googleTitle,
}) => {
  return (
    <>
      <Row>
        {statsData?.map((el, index) => {
          const { Icon, title, content, color } = el;

          return (
            <Col md={3} xs={6} key={index}>
              <Card className="p-1 m-1">
                <div
                  className={`text-${color} bg-light-${color} rounded-circle p-1 mb-1 w-auto mx-auto`}
                >
                  <Icon size={20} />
                </div>

                <h4 className="fw-bolder text-dark mb-50 text-center">
                  {content}
                </h4>

                <h6 className="mb-0 text-center">{title}</h6>
              </Card>
            </Col>
          );
        })}
      </Row>
      <Card>
        <CardBody>
          <h4 className="fw-bolder border-bottom pb-1 mb-2">
            {title ?? "جزئیات"}
          </h4>
          {interactionData?.length > 0 && (
            <>
              <h6 className="text-muted mb-2">تعامل کاربران</h6>
              <Row className="gy-2">
                {interactionData.map((el, index) => {
                  const { Icon, title, content, color } = el;

                  return (
                    <Col md={3} xs={6} key={index}>
                      <div className="d-flex align-items-center gap-1">
                        <div
                          className={`bg-light-${color} text-${color} rounded-circle p-1`}
                        >
                          <Icon size={20} />
                        </div>

                        <div>
                          <h5 className="fw-bolder mb-25">{content}</h5>
                          <span className="text-muted">{title}</span>
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
              <hr className="my-2" />
            </>
          )}

          <h6 className="text-muted mb-1">توضیحات کوتاه</h6>
          <p className="mb-2 text-dark">{miniDescribe}</p>
          <h6 className="text-muted mb-1">توضیحات کامل</h6>

          <div className="mb-0 text-dark">
            <EditorRenderer data={describe} />
          </div>

          {tags?.length > 0 && (
            <>
              <hr className="my-2" />
              <h6 className="text-muted mb-1">{tagsTitle ?? "برچسب‌ها"}</h6>
              <div className="d-flex flex-row flex-wrap gap-1">
                {tags.map((el, index) => (
                  <Badge key={index} color="light-primary" className="p-75">
                    {el}
                  </Badge>
                ))}
              </div>
            </>
          )}

          <hr className="my-2" />
          <h6 className="text-muted mb-1">عنوان سئو</h6>
          <p className="fw-bolder mb-0">
            {googleTitle ?? "عنوان سئو ثبت نشده است"}
          </p>
        </CardBody>
      </Card>
    </>
  );
};

export default MoreDetailTab;
