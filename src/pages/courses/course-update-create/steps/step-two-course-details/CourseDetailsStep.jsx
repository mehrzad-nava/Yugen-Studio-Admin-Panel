import { useFormikContext } from "formik";
import { Row, Button } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";
import FormField from "../../../../../common/components/form-field-components/form-field/FormField";
import FormSelectField from "../../../../../common/components/form-field-components/form-select-field/FormSelectField";
import { useCourseFormOptions } from "../../../../../hooks/course-hooks/useCourseFormOptions";

const stepFields = [
  "courseTypeId",
  "courseStatusId",
  "courseLvlId",
  "classId",
  "teacherId",
  "tremId",
  "shortLink",
  "uniqeUrlString",
];

const CourseDetailsStep = ({ onNext, onPrevious, isEdit }) => {
  const { validateForm, setFieldTouched } = useFormikContext();

  const {
    courseTypeOptions,
    courseStatusOptions,
    courseLevelOptions,
    classroomOptions,
    teacherOptions,
    termOptions,
  } = useCourseFormOptions();

  const handleNext = async () => {
    const validationErrors = await validateForm();
    const stepErrors = stepFields.filter((name) => validationErrors[name]);
    if (stepErrors.length) {
      stepErrors.forEach((name) => {
        setFieldTouched(name, true, false);
      });
      return;
    }
    onNext();
  };

  return (
    <>
      <h5 className="mb-2">اضافه کردن جزئیات دوره</h5>
      <Row className="gy-1">
        <FormSelectField
          labelText="شناسه استاد"
          name="teacherId"
          placeholder="معلم دوره را انتخاب کنید"
          options={teacherOptions}
        />
        <FormSelectField
          labelText="سطح دوره"
          name="courseLvlId"
          placeholder="سطح برگزاری دوره را انتخاب کنید"
          value="salam"
          options={courseLevelOptions}
        />
        <FormSelectField
          labelText="وضعیت دوره"
          name="courseStatusId"
          placeholder="وضعیت برگزاری را انتخاب کنید"
          options={courseStatusOptions}
        />
        <FormSelectField
          labelText="نوع دوره"
          name="courseTypeId"
          placeholder="نحوه برگزاری را انتخاب کنید"
          options={courseTypeOptions}
          isUnknown={isEdit}
        />
        <FormSelectField
          labelText="شناسه کلاس"
          name="classId"
          placeholder="نام کلاس را انتخاب کنید"
          options={classroomOptions}
          isUnknown={isEdit}
        />
        <FormSelectField
          labelText="شناسه ترم"
          name="tremId"
          placeholder="نوع ترم را انتخاب کنید"
          options={termOptions}
          isUnknown={isEdit}
        />
        <FormField
          labelText="لینک کوتاه دوره"
          name="shortLink"
          placeholder="لینک کوتاه را وارد کنید"
          isUnknown={isEdit}
        />
        <FormField
          labelText="آدرس یکتای دوره"
          name="uniqeUrlString"
          placeholder="رشته منحصر به فرد را وارد کنید"
          isUnknown={isEdit}
        />
      </Row>

      <div className="d-flex justify-content-between mt-2">
        <Button type="button" color="primary" onClick={onPrevious}>
          <ChevronRight size={14} className="me-50" />
          قبلی
        </Button>
        <Button type="button" color="primary" onClick={handleNext}>
          بعدی
          <ChevronLeft size={14} className="ms-50" />
        </Button>
      </div>
    </>
  );
};

export default CourseDetailsStep;
