import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
  Input,
  Form,
  FormFeedback,
} from "reactstrap";
import { useFormik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object({
  categoryName: Yup.string().trim().required("نام دسته‌بندی الزامی است"),
  googleTitle: Yup.string(),
  GoogleDescribe: Yup.string(),
});

const BlogCategoryFormModal = ({
  open,
  toggle,
  title,
  submitText,
  initialValues,
  onSubmit,
  isPending = false,
  isEdit = false,
}) => {
  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema,
    onSubmit,
  });

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      onClosed={() => formik.resetForm()}
    >
      <ModalHeader toggle={toggle}>{title}</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="categoryName">
              نام دسته‌بندی
            </Label>
            <Input
              id="categoryName"
              placeholder="نام دسته‌بندی را وارد کنید"
              {...formik.getFieldProps("categoryName")}
              invalid={Boolean(
                formik.touched.categoryName && formik.errors.categoryName,
              )}
            />
            <FormFeedback>{formik.errors.categoryName}</FormFeedback>
          </div>

          <div className="mb-2">
            <Label className="fw-bolder" for="googleTitle">
              عنوان گوگل (SEO)
            </Label>
            <Input
              id="googleTitle"
              placeholder="عنوان گوگل را وارد کنید"
              {...formik.getFieldProps("googleTitle")}
            />
          </div>

          <div className="mb-1">
            <Label className="fw-bolder" for="GoogleDescribe">
              توضیحات گوگل (SEO)
            </Label>
            <Input
              id="GoogleDescribe"
              type="textarea"
              rows={4}
              placeholder="توضیحات گوگل را وارد کنید"
              {...formik.getFieldProps("GoogleDescribe")}
            />
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button
            type="button"
            color="secondary"
            outline
            onClick={toggle}
            disabled={isPending}
          >
            انصراف
          </Button>

          <Button
            type="submit"
            color="primary"
            disabled={isPending || (isEdit && !formik.dirty)}
          >
            {isPending ? "در حال ذخیره..." : submitText}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default BlogCategoryFormModal;
