import { useEffect, useRef } from "react";
import EditorJS from "@editorjs/editorjs";
import Header from "@editorjs/header";
import { useField, useFormikContext } from "formik";
import { FormFeedback } from "reactstrap";

const parseEditorData = (value) => {
  if (!value) return { blocks: [] };

  try {
    const parsed = JSON.parse(value);
    if (Array.isArray(parsed.blocks)) return parsed;
  } catch {
    // Plain text from older course descriptions.
  }

  return {
    blocks: [{ type: "paragraph", data: { text: value } }],
  };
};

const CourseDescriptionEditor = ({ name = "describe" }) => {
  const holderRef = useRef(null);
  const editorRef = useRef(null);
  const updateFieldRef = useRef(null);
  const markTouchedRef = useRef(null);
  const [field, meta] = useField(name);
  const { setFieldValue, setFieldTouched } = useFormikContext();

  updateFieldRef.current = setFieldValue;
  markTouchedRef.current = setFieldTouched;

  const initialValueRef = useRef(field.value);

  useEffect(() => {
    let mounted = true;
    const editor = new EditorJS({
      holder: holderRef.current,
      placeholder: "توضیحات دوره را وارد کنید",
      data: parseEditorData(initialValueRef.current),
      minHeight: 320,
      tools: {
        header: {
          class: Header,
          inlineToolbar: true,
          config: { levels: [2, 3, 4], defaultLevel: 2 },
        },
      },
      onChange: async (api) => {
        try {
          const data = await api.saver.save();
          if (mounted) {
            updateFieldRef.current(name, JSON.stringify(data), false);
          }
        } catch (error) {
          console.error("Editor.js save failed:", error);
        }
      },
    });

    editorRef.current = editor;

    return () => {
      mounted = false;
      editor.isReady
        .then(() => editor.destroy())
        .catch(() => {});
      editorRef.current = null;
    };
  }, [name]);

  return (
    <div onBlur={() => markTouchedRef.current(name, true)}>
      <div
        className={`border rounded p-1 ${meta.touched && meta.error ? "border-danger" : ""}`}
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

export default CourseDescriptionEditor;
