import { useFormikContext } from "formik";
import { Col, Label, Button } from "reactstrap";
import { UploadCloud, FileText, X } from "react-feather";
import { useDropzone } from "react-dropzone";
import "@styles/react/libs/file-uploader/file-uploader.scss";
import { useEffect, useState } from "react";

const FormImageUploader = ({ labelText, imageUrl = "" }) => {
  const { values, setFieldValue } = useFormikContext();

  const { getRootProps, getInputProps } = useDropzone({
    multiple: false,
    accept: {
      "image/*": [],
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length) {
        setFieldValue("image", acceptedFiles[0]);
      }
    },
  });

  const file = values["image"];
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!file) {
      setPreview(imageUrl ?? "");
      return;
    }

    const url = URL.createObjectURL(file);
    setPreview(url);

    return () => URL.revokeObjectURL(url);
  }, [file]);

  return (
    <Col xs={12}>
      <div className="d-flex align-items-center gap-1 mb-1">
        <Label className="form-label mb-0">{labelText}</Label>
        <Button type="button" color="primary" size="sm" disabled>
          ساخت به کمک AI
        </Button>
      </div>

      <div
        {...getRootProps({
          className: "dropzone align-items-center",
        })}
        style={{ minHeight: "200px" }}
      >
        <input {...getInputProps()} />

        <div className="d-flex align-items-center justify-content-center flex-column">
          <UploadCloud size={48} className="text-primary mb-1" />
          <h5>فایل ها را اینجا بکشید یا کلیک کنید</h5>
          <p className="text-secondary mb-0">
            فایل ها را اینجا رها کنید یا روی{" "}
            <span className="text-primary">مرور</span> کلیک کنید
          </p>
        </div>
      </div>

      {(values["image"] || imageUrl) && (
        <div className="d-flex align-items-center justify-content-between border rounded p-1 mt-1">
          <div className="d-flex align-items-center gap-1">
            <img
              src={preview}
              alt={file?.name}
              width={40}
              height={40}
              className="rounded object-fit-cover"
            />
            <span>{file?.name || imageUrl?.split("/").pop()}</span>
          </div>
          {preview !== imageUrl && (
            <Button
              type="button"
              color="danger"
              size="sm"
              outline
              onClick={() => setFieldValue("image", null)}
            >
              <X size={16} />
            </Button>
          )}
        </div>
      )}
    </Col>
  );
};

export default FormImageUploader;
