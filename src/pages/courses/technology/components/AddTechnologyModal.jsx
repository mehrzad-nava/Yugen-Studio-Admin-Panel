import { useFormik } from "formik";
import * as Yup from "yup";
import { Form, FormFeedback } from "reactstrap";
import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
  Input,
} from "reactstrap";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTechnology } from "../../../../core/services/technology/technology.service";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  techName: Yup.string().trim().required("نام تکنولوژی الزامی است"),
  describe: Yup.string().trim().required("توضیحات تکنولوژی الزامی است"),
  iconAddress: Yup.string().trim().url("آدرس تصویر معتبر نیست"),
});

const AddTechnologyModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();
  const { mutate: createTechnology, isPending } = useMutation({
    mutationFn: addTechnology,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "تکنولوژی اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["technology", "list"],
      });

      toggle();
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن تکنولوژی ناموفق بود",
      );
    },
  });

  const formik = useFormik({
    initialValues: {
      techName: "",
      describe: "",
      iconAddress: "",
    },

    validationSchema,

    onSubmit: (values) => {
      console.log(values);
      createTechnology(values);
    },
  });

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="lg"
      onClosed={() => {
        formik.resetForm();
      }}
    >
      <ModalHeader toggle={toggle}>افزودن تکنولوژی</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="techName">
              نام تکنولوژی
            </Label>
            <Input
              id="techName"
              type="text"
              placeholder="نام تکنولوژی را وارد کنید"
              {...formik.getFieldProps("techName")}
              invalid={Boolean(
                formik.touched.techName && formik.errors.techName,
              )}
            />
            <FormFeedback>{formik.errors.techName}</FormFeedback>
          </div>
          <div className="mb-2">
            <Label className="fw-bolder" for="describe">
              توضیحات تکنولوژی
            </Label>
            <Input
              id="describe"
              type="textarea"
              rows={3}
              placeholder="توضیحات تکنولوژی را وارد کنید"
              {...formik.getFieldProps("describe")}
              invalid={Boolean(
                formik.touched.describe && formik.errors.describe,
              )}
            />
            <FormFeedback>{formik.errors.describe}</FormFeedback>
          </div>
          <div className="mb-1">
            <Label className="fw-bolder" for="iconAddress">
              آدرس تصویر تکنولوژی
            </Label>
            <Input
              id="iconAddress"
              type="text"
              placeholder="مثال: https://image.com/image.png"
              dir="ltr"
              {...formik.getFieldProps("iconAddress")}
              invalid={Boolean(
                formik.touched.iconAddress && formik.errors.iconAddress,
              )}
            />
            <FormFeedback>{formik.errors.iconAddress}</FormFeedback>
            <small className="text-muted d-block mt-50">
              لینک مستقیم تصویر مورد نظر خود را وارد کنید.
            </small>
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>
          <Button type="submit" color="primary" disabled={isPending}>
            افزودن تکنولوژی
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default AddTechnologyModal;
