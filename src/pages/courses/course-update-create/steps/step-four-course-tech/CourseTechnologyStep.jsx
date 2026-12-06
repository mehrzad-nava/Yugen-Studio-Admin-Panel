import { useFormikContext } from "formik";
import { Row, Button } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";
import FormSelectField from "../../../../../common/components/form-field-components/form-select-field/FormSelectField";
import { formFieldOptions } from "../../../../../utility/utils/selectOptions";
import { useTechnologies } from "../../../../../hooks/useTechnologies";

const stepFields = ["technologyIds"];

const CourseTechnologyStep = ({ onNext, onPrevious }) => {
  const { validateForm, setFieldTouched } = useFormikContext();

  const { data: technologies } = useTechnologies();

  const technologyOptions = formFieldOptions(technologies, "techName");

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
      <h5 className="mb-2">تکنولوژی و دسته‌بندی</h5>

      <Row>
        <FormSelectField
          labelText="تکنولوژی دوره"
          name="technologyIds"
          placeholder="تکنولوژی دوره را انتخاب کنید"
          options={technologyOptions}
          isMulti
          md={12}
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

export default CourseTechnologyStep;
