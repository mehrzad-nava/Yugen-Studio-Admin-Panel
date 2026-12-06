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
  Row,
} from "reactstrap";
import { useFormik, FormikProvider } from "formik";
import * as Yup from "yup";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import DateFormField from "../../../../../common/components/form-field-components/form-date-field/DateFormField";

const validationSchema = Yup.object({
  termId: Yup.string().required("انتخاب ترم الزامی است"),

  startCloseDate: Yup.date()
    .typeError("تاریخ شروع نامعتبر است")
    .required("تاریخ شروع الزامی است"),

  endCloseDate: Yup.date()
    .typeError("تاریخ پایان نامعتبر است")
    .min(Yup.ref("startCloseDate"), "تاریخ پایان نباید قبل از شروع باشد")
    .required("تاریخ پایان الزامی است"),

  closeReason: Yup.string().trim().required("دلیل بسته بودن الزامی است"),
});

const TermTimeFormModal = ({
  open,
  toggle,
  title,
  submitText,
  initialValues,
  onSubmit,
  isPending = false,
  isEdit = false,
  terms,
}) => {
  const options =
    terms?.map((term) => ({
      label: term.termName,
      value: term.id,
    })) ?? [];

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
      size="md"
      onClosed={() => formik.resetForm()}
    >
      <ModalHeader toggle={toggle}>{title}</ModalHeader>

      <FormikProvider value={formik}>
        <Form onSubmit={formik.handleSubmit}>
          <ModalBody>
            {!isEdit && (
              <div className="mb-2">
                <Label className="fw-bolder">ترم</Label>
                <Select
                  theme={selectThemeColors}
                  className="react-select"
                  classNamePrefix="select"
                  options={options}
                  onChange={(option) =>
                    formik.setFieldValue("termId", option?.value ?? "")
                  }
                  placeholder="ترم را انتخاب کنید"
                />

                {formik.touched.termId && formik.errors.termId && (
                  <small className="text-danger">{formik.errors.termId}</small>
                )}
              </div>
            )}

            <Row className="mb-2">
              <DateFormField
                labelText="زمان شروع بسته بودن"
                name="startCloseDate"
              />
              <DateFormField
                labelText="زمان پایان بسته بودن"
                name="endCloseDate"
              />
            </Row>

            <div className="mb-1">
              <Label className="fw-bolder" for="closeReason">
                دلیل بسته بودن
              </Label>
              <Input
                id="closeReason"
                placeholder="دلیل بسته بودن را وارد کنید"
                {...formik.getFieldProps("closeReason")}
                invalid={Boolean(
                  formik.touched.closeReason && formik.errors.closeReason,
                )}
              />
              <FormFeedback>{formik.errors.closeReason}</FormFeedback>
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
              color="primary"
              type="submit"
              disabled={isPending || (isEdit && !formik.dirty)}
            >
              {isPending ? "در حال ذخیره..." : submitText}
            </Button>
          </ModalFooter>
        </Form>
      </FormikProvider>
    </Modal>
  );
};

export default TermTimeFormModal;
