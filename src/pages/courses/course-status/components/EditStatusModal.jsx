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
import { updateCourseStatus } from "../../../../core/services/course/course-status/courseStatus.service";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  statusName: Yup.string().trim().required("نام وضعیت الزامی است"),
});

const EditStatusModal = ({ open, toggle, status }) => {
  const queryClient = useQueryClient();
  const { mutate: editStatus, isPending } = useMutation({
    mutationFn: updateCourseStatus,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "وضعیت دوره ویرایش شد");
      await queryClient.invalidateQueries({
        queryKey: ["courseStatus", "list"],
      });
      toggle();
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "ویرایش وضعیت ناموفق بود");
    },
  });

  const formik = useFormik({
    initialValues: {
      id: status?.id ?? "",
      statusName: status?.statusName ?? "",
    },

    enableReinitialize: true,
    validationSchema,

    onSubmit: (values) => {
      console.log(values);
      editStatus(values);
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
      <ModalHeader toggle={toggle}>ویرایش وضعیت دوره</ModalHeader>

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
            {isPending ? 'درحال ذخیره ...' : 'ذخیره تغییرات'}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default EditStatusModal;
