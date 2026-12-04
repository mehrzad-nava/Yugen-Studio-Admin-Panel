import { Formik, Form } from "formik";
import { Button, Row } from "reactstrap";
import { Filter, Info, RotateCcw } from "react-feather";
import { validationSchema } from "./validationSchema";
import DateFormField from "../../../../../common/components/form-field-components/form-date-field/DateFormField";

const initialValues = {
  startDate: "",
  endDate: "",
};

const ScheduleDateFilter = ({
  onApplyDateRange,
  onResetDateRange,
  disabled = false,
  disabledMessage = "ابتدا یک دوره انتخاب کنید",
}) => {
  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={(values, { setSubmitting }) => {
        onApplyDateRange(values);
        setSubmitting(false);
      }}
    >
      {({ resetForm, isValid, values }) => (
        <Form>
          <Row className="gy-1">
            <DateFormField
              md={12}
              name="startDate"
              labelText="تاریخ شروع"
              disabled={disabled}
            />
            <DateFormField
              md={12}
              name="endDate"
              labelText="تاریخ پایان"
              disabled={disabled}
            />
          </Row>
          <div className="d-flex flex-column gap-1 mt-2">
            <Button
              type="submit"
              color="primary"
              outline
              disabled={disabled || !values.startDate || !values.endDate}
            >
              <Filter size={16} className="me-50" />
              نمایش بازه
            </Button>
            {(disabled || !values.startDate || !values.endDate) && (
              <div className="d-flex justify-content-center align-items-center text-muted">
                <Info size={14} className="me-50 flex-shrink-0" />
                <small className="text-center">
                  {disabled
                    ? disabledMessage
                    : "ابتدا بازه زمانی را انتخاب کنید"}
                </small>
              </div>
            )}
            <Button
              type="button"
              color="secondary"
              outline
              onClick={() => {
                resetForm();
                onResetDateRange();
              }}
            >
              <RotateCcw size={16} className="me-50" />
              پاک کردن فیلتر
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ScheduleDateFilter;
