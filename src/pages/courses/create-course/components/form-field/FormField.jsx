import { Field, useFormikContext } from "formik";
import { Col, FormFeedback, Input, Label } from "reactstrap";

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

export default FormField;
