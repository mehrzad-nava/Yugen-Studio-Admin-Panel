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
  termName: Yup.string().trim().required("نام ترم الزامی است"),

  startDate: Yup.date()
    .typeError("تاریخ شروع نامعتبر است")
    .required("تاریخ شروع الزامی است"),

  endDate: Yup.date()
    .typeError("تاریخ پایان نامعتبر است")
    .min(Yup.ref("startDate"), "تاریخ پایان نباید قبل از شروع باشد")
    .required("تاریخ پایان الزامی است"),
});

const TermFormModal = ({
  open,
  toggle,
  title,
  submitText,
  initialValues,
  onSubmit,
  isPending = false,
  isEdit = false,
  departments,
}) => {
  const statusOptions = [
    { label: "منقضی‌نشده", value: false },
    { label: "منقضی‌شده", value: true },
  ];

  const departmentOptions =
    departments?.map((department) => ({
      label: department.depName,
      value: department.id,
    })) ?? [];

  const formik = useFormik({
    initialValues,
    enableReinitialize: true,
    validationSchema: isEdit
      ? validationSchema
      : validationSchema.shape({
          departmentId: Yup.string().required("انتخاب دپارتمان الزامی است"),
        }),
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
            <div className="mb-2">
              <Label className="fw-bolder" for="termName">
                نام ترم
              </Label>
              <Input
                id="termName"
                placeholder="نام ترم را وارد کنید"
                {...formik.getFieldProps("termName")}
                invalid={Boolean(
                  formik.touched.termName && formik.errors.termName,
                )}
              />
              <FormFeedback>{formik.errors.termName}</FormFeedback>
            </div>

            {!isEdit && (
              <div className="mb-2">
                <Label className="fw-bolder">دپارتمان</Label>
                <Select
                  theme={selectThemeColors}
                  className="react-select"
                  classNamePrefix="select"
                  options={departmentOptions}
                  value={
                    departmentOptions.find(
                      (option) => option.value === formik.values.departmentId,
                    ) ?? null
                  }
                  onChange={(option) =>
                    formik.setFieldValue("departmentId", option?.value ?? "")
                  }
                  placeholder="دپارتمان را انتخاب کنید"
                />

                {formik.touched.departmentId && formik.errors.departmentId && (
                  <small className="text-danger">
                    {formik.errors.departmentId}
                  </small>
                )}
              </div>
            )}

            <Row>
              <DateFormField labelText="زمان شروع" name="startDate" />
              <DateFormField labelText="زمان پایان" name="endDate" />
            </Row>

            {isEdit && (
              <div className="mb-2">
                <Label className="fw-bolder">وضعیت ترم</Label>
                <Select
                  theme={selectThemeColors}
                  className="react-select"
                  classNamePrefix="select"
                  options={statusOptions}
                  value={
                    statusOptions.find(
                      (option) => option.value === formik.values.expire,
                    ) ?? null
                  }
                  onChange={(option) =>
                    formik.setFieldValue("expire", option.value)
                  }
                />
              </div>
            )}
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
export default TermFormModal;
