import { Field, useFormikContext } from "formik";
import { Col, FormFeedback, Input, Label } from "reactstrap";

const FormField = ({
  labelText,
  name,
  type = "text",
  min = undefined,
  rows,
  disabled = false,
  placeholder,
  isUnknown,
  md = 6,
}) => {
  const { touched, errors } = useFormikContext();
  return (
    <Col md={md} xs={12}>
      <Label className="form-label" for={name}>
        {labelText}
      </Label>
      <Field
        as={Input}
        name={name}
        id={name}
        type={type}
        min={min}
        rows={rows}
        disabled={disabled}
        placeholder={isUnknown ? "مقدار فعلی در دسترس نیست" : placeholder}
        invalid={touched[name] && errors[name]}
      />
      <FormFeedback>{errors[name]}</FormFeedback>
    </Col>
  );
};

export default FormField;
