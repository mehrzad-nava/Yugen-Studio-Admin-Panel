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
  groupName: Yup.string().trim().required("نام گروه الزامی است"),
  groupLink: Yup.string()
    .trim()
    .url("لینک گروه معتبر نیست")
    .required("لینک گروه الزامی است"),
});

const SocialGroupFormModal = ({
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
            <Label className="fw-bolder" for="groupName">
              نام گروه
            </Label>
            <Input
              id="groupName"
              placeholder="نام گروه را وارد کنید"
              {...formik.getFieldProps("groupName")}
              invalid={Boolean(
                formik.touched.groupName && formik.errors.groupName,
              )}
            />
            <FormFeedback>{formik.errors.groupName}</FormFeedback>
          </div>

          <div className="mb-1">
            <Label className="fw-bolder" for="groupLink">
              لینک گروه
            </Label>
            <Input
              id="groupLink"
              placeholder="https://t.me/example"
              dir="ltr"
              {...formik.getFieldProps("groupLink")}
              invalid={Boolean(
                formik.touched.groupLink && formik.errors.groupLink,
              )}
            />
            <FormFeedback>{formik.errors.groupLink}</FormFeedback>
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

export default SocialGroupFormModal;
