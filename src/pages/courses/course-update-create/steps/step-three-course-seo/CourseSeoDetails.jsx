import { useFormikContext } from "formik";
import { Row, Button } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";
import { useDropzone } from "react-dropzone";
import FormField from "../../../../../common/components/form-field-components/form-field/FormField";
import "@styles/react/libs/file-uploader/file-uploader.scss";
import FormImageUploader from "../../../../../common/components/form-field-components/form-image-uploader/FormImageUploder";

const stepFields = [
  "googleTitle",
  "googleSchema",
  "coursePrerequisiteId",
  "image",
];

const CourseSeoDetails = ({ onNext, onPrevious, isEdit, imageUrl }) => {
  const { values, validateForm, setFieldTouched, setFieldValue } =
    useFormikContext();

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
      <h5 className="mb-2">اطلاعات سئو دوره</h5>
      <Row className="gy-1">
        <FormField
          labelText="عنوان گوگل دوره"
          name="googleTitle"
          placeholder="عنوان گوگل دوره را وارد کنید"
        />
        <FormField
          labelText="گوگل اسکیما"
          name="googleSchema"
          placeholder="گوگل اسکیما را وارد کنید"
          isUnknown={isEdit}
        />
        <FormField
          labelText="پیش نیاز دوره"
          name="coursePrerequisiteId"
          placeholder="شناسه پیش نیاز دوره را وارد کنید"
          isUnknown={isEdit}
        />
        <FormImageUploader labelText="تصویر دوره" imageUrl={imageUrl} />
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

export default CourseSeoDetails;
