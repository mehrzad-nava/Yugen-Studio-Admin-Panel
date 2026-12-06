import { useEffect, useState } from "react";
import { useFormikContext } from "formik";
import { Row, Col, Button, Badge, Spinner } from "reactstrap";
import {
  ChevronRight,
  Check,
  User,
  Users,
  DollarSign,
  Layers,
  CreditCard,
  Globe,
  List,
  Code,
  FileText,
  Image,
} from "react-feather";
import ReviewStat from "../../../../create/review/ReviewField";
import ReviewSection from "../../../../create/review/ReviewSection";
import ReviewField from "../../../../create/review/ReviewStat";
import EditorRenderer from "../../../../../common/components/editor-renderer/ٍEditorRenderer";
import { getOptionLabel } from "../../../../../utility/utils/selectOptions";
import { useCourseFormOptions } from "../../../../../hooks/course-hooks/useCourseFormOptions";

const CourseReviewStep = ({ onPrevious, isEdit }) => {
  const { values, isSubmitting } = useFormikContext();
  const [preview, setPreview] = useState("");

  const {
    courseTypeOptions,
    courseStatusOptions,
    courseLevelOptions,
    classroomOptions,
    teacherOptions,
    termOptions,
    technologyOptions,
  } = useCourseFormOptions();

  const technologyIds = values.technologyIds ?? [];

  const selectedTechnologies = technologyOptions.filter((option) =>
    technologyIds.includes(option.value),
  );

  useEffect(() => {
    if (!values.image) {
      setPreview("");
      return;
    }

    const url = URL.createObjectURL(values.image);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [values.image]);

  const formatDate = (date) =>
    date ? new Date(date).toLocaleDateString("fa-IR") : "—";

  return (
    <>
      <h5 className="mb-25">
        {isEdit ? "بررسی و ویرایش دوره" : "بررسی و ثبت دوره"}
      </h5>

      <p className="text-muted mb-2">
        اطلاعات دوره را قبل از ثبت نهایی بررسی کنید
      </p>

      <Row className="gy-2">
        <Col xs={12}>
          <div className="border rounded p-2">
            <Row className="align-items-center gy-2">
              <Col md={3} xs={12}>
                {preview ? (
                  <img
                    src={preview}
                    alt={values.title}
                    className="w-100 rounded"
                    style={{
                      height: "180px",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <div
                    className="border rounded d-flex align-items-center justify-content-center text-muted"
                    style={{ height: "180px" }}
                  >
                    <Image size={40} />
                  </div>
                )}
              </Col>

              <Col md={9} xs={12}>
                <div className="d-flex flex-wrap gap-50 mb-1">
                  <Badge color="light-primary">
                    {getOptionLabel(courseTypeOptions, values.courseTypeId)}
                  </Badge>

                  <Badge color="light-warning">
                    {getOptionLabel(courseLevelOptions, values.courseLvlId)}
                  </Badge>

                  <Badge color="light-info">
                    {getOptionLabel(courseStatusOptions, values.courseStatusId)}
                  </Badge>
                </div>

                <h3 className="fw-bolder">{values.title}</h3>

                <p className="text-muted">{values.miniDescribe}</p>

                <div className="d-flex align-items-center gap-50">
                  <User size={18} />

                  <span className="fw-bold">
                    {getOptionLabel(teacherOptions, values.teacherId)}
                  </span>
                </div>
              </Col>
            </Row>

            <hr className="my-2" />

            <Row>
              <Col md={3} xs={6}>
                <ReviewStat
                  icon={DollarSign}
                  labelText="هزینه دوره"
                  value={
                    values.cost === "" || values.cost == null
                      ? "—"
                      : Number(values.cost).toLocaleString("fa-IR")
                  }
                />
              </Col>

              <Col md={3} xs={6}>
                <ReviewStat
                  icon={Users}
                  labelText="ظرفیت دوره"
                  value={values.capacity}
                />
              </Col>

              <Col md={3} xs={6}>
                <ReviewStat
                  icon={Layers}
                  labelText="تعداد جلسات"
                  value={values.sessionNumber}
                />
              </Col>

              <Col md={3} xs={6}>
                <ReviewStat
                  icon={CreditCard}
                  labelText="شماره پرداخت فعلی"
                  value={values.currentCoursePaymentNumber}
                />
              </Col>
            </Row>
          </div>
        </Col>

        <Col lg={6} xs={12}>
          <ReviewSection title="اطلاعات تکمیلی دوره" icon={List}>
            <ReviewField
              labelText="زمان شروع دوره"
              value={formatDate(values.startTime)}
            />

            <ReviewField
              labelText="زمان پایان دوره"
              value={formatDate(values.endTime)}
            />

            <ReviewField
              labelText="کلاس دوره"
              value={getOptionLabel(classroomOptions, values.classId)}
            />

            <ReviewField
              labelText="ترم دوره"
              value={getOptionLabel(termOptions, values.tremId)}
            />

            <ReviewField
              labelText="پیش نیاز دوره"
              value={values.coursePrerequisiteId}
            />
          </ReviewSection>
        </Col>

        <Col lg={6} xs={12}>
          <ReviewSection title="اطلاعات سئو" icon={Globe}>
            <ReviewField labelText="عنوان گوگل" value={values.googleTitle} />

            <ReviewField labelText="گوگل اسکیما" value={values.googleSchema} />

            <ReviewField labelText="لینک کوتاه" value={values.shortLink} />

            <ReviewField labelText="آدرس یکتا" value={values.uniqeUrlString} />
          </ReviewSection>
        </Col>
        {!isEdit && (
          <Col xs={12}>
            <ReviewSection title="تکنولوژی‌های دوره" icon={Code}>
              <div className="d-flex flex-wrap gap-50">
                {selectedTechnologies.map((technology) => (
                  <Badge
                    key={technology.value}
                    color="light-primary"
                    pill
                    className="px-1 py-50"
                  >
                    {technology.label}
                  </Badge>
                ))}

                {!selectedTechnologies.length && (
                  <span className="text-muted">تکنولوژی انتخاب نشده است</span>
                )}
              </div>
            </ReviewSection>
          </Col>
        )}

        <Col xs={12}>
          <ReviewSection title="توضیحات دوره" icon={FileText}>
            <EditorRenderer data={values.describe} />
          </ReviewSection>
        </Col>
      </Row>

      <div className="d-flex justify-content-between mt-2">
        <Button
          type="button"
          color="primary"
          onClick={onPrevious}
          disabled={isSubmitting}
        >
          <ChevronRight size={14} className="me-50" />
          قبلی
        </Button>

        <Button type="submit" color="success" disabled={isSubmitting}>
          {isSubmitting ? (
            <Spinner size="sm" className="me-50" />
          ) : (
            <Check size={16} className="me-50" />
          )}
          {isEdit ? "ذخیره تغییرات" : "ایجاد دوره"}
        </Button>
      </div>
    </>
  );
};

export default CourseReviewStep;
