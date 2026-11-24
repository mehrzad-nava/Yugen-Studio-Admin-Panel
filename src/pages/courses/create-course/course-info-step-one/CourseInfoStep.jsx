import { Field, useFormikContext } from "formik";
import { Row, Col, Input, Label, Button, FormFeedback } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";
import CourseDescriptionEditor from "../CourseDescriptionEditor";
import DateFormField from "../../components/DateFormField";
import { NumericFormat } from "react-number-format";

const FormField = ({
  labelText,
  name,
  type = "text",
  min = undefined,
  placeholder,
}) => {
  const { touched, errors } = useFormikContext();
  return (
    <Col md={6} xs={12}>
      <Label className="form-label" for={name}>
        {labelText}
      </Label>
      <Field
        as={Input}
        name={name}
        id={name}
        type={type}
        min={min}
        placeholder={placeholder}
        invalid={touched[name] && errors[name]}
      />
      <FormFeedback>{errors[name]}</FormFeedback>
    </Col>
  );
};

const CourseInfoStep = ({ onNext }) => {
  const { values, errors, validateForm, setFieldTouched, setFieldValue } =
    useFormikContext();

  const handleNext = async () => {
    const validationErrors = await validateForm();

    if (Object.keys(validationErrors).length) {
      Object.keys(validationErrors).forEach((name) => {
        setFieldTouched(name, true, false);
      });
      return;
    }

    onNext();
  };

  return (
    <>
      <h5 className="mb-2">اضافه کردن اطلاعات دوره</h5>

      <Row className="gy-1">
        <FormField labelText="عنوان دوره" name="title" placeholder="عنوان" />
        <FormField
          labelText="توضیحات کوتاه دوره"
          name="miniDescribe"
          placeholder="توضیحات کوتاه"
        />
        <Col md={6} xs={12}>
          <Label className="form-label" for="cost">
            هزینه دوره
          </Label>

          <NumericFormat
            customInput={Input}
            thousandSeparator=","
            allowNegative={false}
            value={values.cost}
            onValueChange={({ floatValue }) =>
              setFieldValue("cost", floatValue ?? "")
            }
            placeholder="0"
          />

          <FormFeedback>{errors.cost}</FormFeedback>
        </Col>
        <FormField
          labelText="شماره پرداخت فعلی دوره"
          name="currentCoursePaymentNumber"
          type="number"
          min={0}
          placeholder="0"
        />
        <FormField
          labelText="ظرفیت دوره"
          name="capacity"
          type="number"
          min={1}
          placeholder="0"
        />
        <FormField
          labelText="تعداد جلسات"
          name="sessionNumber"
          type="number"
          min={1}
          placeholder="0"
        />
        <Col xs={12}>
          <div className="d-flex align-items-center gap-1 mb-50">
            <Label className="form-label mb-0">توضیحات دوره</Label>
            <Button type="button" size="sm" color="primary" disabled>
              ساخت به کمک AI
            </Button>
          </div>
          <CourseDescriptionEditor name="describe" />
        </Col>
        <DateFormField labelText="زمان شروع دوره" name="startTime" />
        <DateFormField labelText="زمان پایان دوره" name="endTime" />
      </Row>
      <div className="d-flex justify-content-between mt-2">
        <Button type="button" color="secondary" outline disabled>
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

export default CourseInfoStep;
