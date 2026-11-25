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
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { addCourseStatus } from "../../../../core/services/course/course-status/courseStatus.service";

const validationSchema = Yup.object({
  statusName: Yup.string().trim().required("نام وضعیت الزامی است"),
});

const AddStatusModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();
  const { mutate: createStatus, isPending } = useMutation({
    mutationFn: addCourseStatus,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت دوره اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["courseStatus", "list"],
      });

      toggle();
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "افزودن وضعیت ناموفق بود");
    },
  });

  const formik = useFormik({
    initialValues: {
      statusName: "",
    },

    validationSchema,

    onSubmit: (values) => {
      createStatus(values);
    },
  });

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="md"
      onClosed={() => formik.resetForm()}
    >
      <ModalHeader toggle={toggle}>افزودن وضعیت دوره</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-1">
            <Label className="fw-bolder" for="statusName">
              نام وضعیت
            </Label>

            <Input
              id="statusName"
              type="text"
              placeholder="نام وضعیت را وارد کنید"
              {...formik.getFieldProps("statusName")}
              invalid={Boolean(
                formik.touched.statusName && formik.errors.statusName,
              )}
            />

            <FormFeedback>{formik.errors.statusName}</FormFeedback>
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>

          <Button color="primary" type="submit" disabled={isPending}>
            {isPending ? "در حال افزودن..." : "افزودن وضعیت"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default AddStatusModal;
