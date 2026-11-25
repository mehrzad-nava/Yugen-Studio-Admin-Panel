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
import { createCourseLevel } from "../../../../core/services/course/course-level/course-level.service";

const validationSchema = Yup.object({
  levelName: Yup.string().trim().required("نام سطح دوره الزامی است"),
});

const AddLevelModal = ({ open, toggle }) => {
  const queryClient = useQueryClient();
  const { mutate: createLevel, isPending } = useMutation({
    mutationFn: createCourseLevel,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "سطح دوره اضافه شد");
      await queryClient.invalidateQueries({
        queryKey: ["courseLevel", "list"],
      });
      toggle();
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "افزودن سطح دوره ناموفق بود",
      );
    },
  });

  const formik = useFormik({
    initialValues: {
      levelName: "",
    },
    validationSchema,
    onSubmit: (values) => {
      createLevel(values);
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
      <ModalHeader toggle={toggle}>افزودن سطح دوره</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-1">
            <Label className="fw-bolder" for="levelName">
              نام سطح دوره
            </Label>
            <Input
              id="levelName"
              type="text"
              placeholder="نام سطح دوره را وارد کنید"
              {...formik.getFieldProps("levelName")}
              invalid={Boolean(
                formik.touched.levelName && formik.errors.levelName,
              )}
            />
            <FormFeedback>{formik.errors.levelName}</FormFeedback>
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>
          <Button color="primary" type="submit" disabled={isPending}>
            {isPending ? "در حال افزودن..." : "افزودن سطح دوره"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default AddLevelModal;
