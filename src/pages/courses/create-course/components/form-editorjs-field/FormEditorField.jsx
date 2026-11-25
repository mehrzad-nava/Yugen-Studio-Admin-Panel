import { useField } from "formik";
import { FormFeedback } from "reactstrap";
import { useEditorJS } from "../../../../../hooks/useEditorJS";

const FormEditorField = ({ name }) => {
  const [field, meta, helpers] = useField(name);

  const holderRef = useEditorJS({
    initialValue: field.value,
    onChange: (data) => helpers.setValue(JSON.stringify(data), false),
  });

  return (
    <div onBlur={() => helpers.setTouched(true)}>
      <div
        className={`border rounded p-1 ${
          meta.touched && meta.error ? "border-danger" : ""
        }`}
        style={{ minHeight: 370 }}
      >
        <div ref={holderRef} />
      </div>

      {meta.touched && meta.error && (
        <FormFeedback className="d-block">{meta.error}</FormFeedback>
      )}
    </div>
  );
};

export default FormEditorField;
