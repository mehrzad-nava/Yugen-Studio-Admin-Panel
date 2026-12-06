import { useFormikContext } from "formik";
import { Row, Col, Button, Label } from "reactstrap";
import { ChevronLeft, ChevronRight } from "react-feather";

import FormEditorField from "../../../../../common/components/form-field-components/form-editorjs-field/FormEditorField";

const stepFields = ["describe"];

const BlogContentStep = ({ onNext, onPrevious }) => {
  const { validateForm, setFieldTouched } = useFormikContext();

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
      <h5 className="mb-25">محتوای بلاگ</h5>

      <p className="text-muted mb-2">
        متن اصلی بلاگ را با استفاده از ویرایشگر وارد کنید
      </p>

      <Row>
        <Col xs={12}>
          <div className="d-flex align-items-center gap-1 mb-1">
            <Label className="form-label mb-0">متن بلاگ</Label>

            <Button type="button" color="primary" size="sm" disabled>
              ساخت به کمک AI
            </Button>
          </div>

          <FormEditorField name="describe" />
        </Col>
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

export default BlogContentStep;
