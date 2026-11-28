import { useFormikContext } from "formik";
import { Col, Label } from "reactstrap";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import "@styles/react/libs/react-select/_react-select.scss";

const FormSelectField = ({
  labelText,
  name,
  options = [],
  placeholder,
  isMulti = false,
  md = 6,
  isUnknown,
  onValueChange,
  disabled = false,
}) => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();
  // console.log(name, values[name])

  const isInvalid = !!(touched[name] && errors[name]);

  return (
    <Col md={md} xs={12}>
      <Label className="form-label" for={name}>
        {labelText}
      </Label>
      <div className={disabled ? "cursor-not-allowed" : ""}>
        <Select
          isMulti={isMulti}
          inputId={name}
          name={name}
          className={`react-select ${isInvalid ? "is-invalid" : ""}`}
          classNamePrefix="select"
          theme={selectThemeColors}
          placeholder={isUnknown ? "مقدار فعلی در دسترس نیست" : placeholder}
          options={options}
          isDisabled={disabled}
          value={
            isMulti
              ? options.filter((option) =>
                  (values[name] ?? []).includes(option.value),
                )
              : options.find((option) => option.value === values[name]) ?? null
          }
          onChange={(selected) => {
            const value = isMulti
              ? selected?.map((option) => option.value) ?? []
              : selected?.value ?? "";

            if (onValueChange) {
              onValueChange(value);
            } else {
              setFieldValue(name, value);
            }
          }}
          onBlur={() => setFieldTouched(name, true)}
          isClearable={false}
        />
      </div>
      {touched[name] && errors[name] && (
        <div className="text-danger font-small-3 mt-25">{errors[name]}</div>
      )}
    </Col>
  );
};

export default FormSelectField;
