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
}) => {
  const { values, errors, touched, setFieldValue, setFieldTouched } =
    useFormikContext();

  return (
    <Col md={md} xs={12}>
      <Label className="form-label" for={name}>
        {labelText}
      </Label>

      <Select
        isMulti={isMulti}
        inputId={name}
        name={name}
        className="react-select"
        classNamePrefix="select"
        theme={selectThemeColors}
        placeholder={placeholder}
        options={options}
        value={
          isMulti
            ? options.filter((option) =>
                (values[name] ?? []).includes(option.value),
              )
            : options.find((option) => option.value === values[name]) ?? null
        }
        onChange={(selected) =>
          setFieldValue(
            name,
            isMulti
              ? selected.map((option) => option.value)
              : selected?.value ?? "",
          )
        }
        onBlur={() => setFieldTouched(name, true)}
        isClearable={false}
      />

      {touched[name] && errors[name] && (
        <div className="text-danger font-small-3 mt-25">{errors[name]}</div>
      )}
    </Col>
  );
};

export default FormSelectField;
