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
import BuildingMap from "../BuildingMap";

const validationSchema = Yup.object({
  buildingName: Yup.string().trim().required("نام ساختمان الزامی است"),
  floor: Yup.number()
    .typeError("شماره طبقه باید عدد باشد")
    .integer("شماره طبقه باید عدد صحیح باشد")
    .required("شماره طبقه الزامی است"),
  latitude: Yup.string().required("انتخاب موقعیت الزامی است"),
  longitude: Yup.string().required("انتخاب موقعیت الزامی است"),
});

const BuildingFormModal = ({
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
      size="lg"
      onClosed={() => formik.resetForm()}
    >
      <ModalHeader toggle={toggle}>{title}</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="buildingName">
              نام ساختمان
            </Label>
            <Input
              id="buildingName"
              placeholder="نام ساختمان را وارد کنید"
              {...formik.getFieldProps("buildingName")}
              invalid={Boolean(
                formik.touched.buildingName && formik.errors.buildingName,
              )}
            />
            <FormFeedback>{formik.errors.buildingName}</FormFeedback>
          </div>

          <div className="mb-2">
            <Label className="fw-bolder" for="floor">
              طبقه
            </Label>
            <Input
              id="floor"
              type="number"
              placeholder="شماره طبقه را وارد کنید"
              {...formik.getFieldProps("floor")}
              invalid={Boolean(formik.touched.floor && formik.errors.floor)}
            />
            <FormFeedback>{formik.errors.floor}</FormFeedback>
          </div>

          <div className="mb-1">
            <Label className="fw-bolder">انتخاب موقعیت</Label>

            {open && (
              <BuildingMap
                latitude={formik.values.latitude}
                longitude={formik.values.longitude}
                editable
                onChange={(lat, lng) => {
                  formik.setValues({
                    ...formik.values,
                    latitude: String(lat),
                    longitude: String(lng),
                  });
                }}
              />
            )}
            {formik.touched.latitude && formik.errors.latitude && (
              <small className="text-danger">{formik.errors.latitude}</small>
            )}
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
    </Modal>
  );
};

export default BuildingFormModal;
