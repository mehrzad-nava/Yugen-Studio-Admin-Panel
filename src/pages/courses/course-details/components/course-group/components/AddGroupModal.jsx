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
import { addCourseGroup } from "../../../../../../core/services/course/course.service";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  GroupName: Yup.string().trim().required("نام گروه الزامی است"),
  GroupCapacity: Yup.number()
    .typeError("ظرفیت گروه باید عدد باشد")
    .integer("ظرفیت گروه باید عدد صحیح باشد")
    .min(1, "ظرفیت گروه باید حداقل یک نفر باشد")
    .required("ظرفیت گروه الزامی است"),
});

const AddGroupModal = ({ open, toggle, CourseId }) => {
  const queryClient = useQueryClient();
  const { mutate: createGroup, isPending } = useMutation({
    mutationFn: addCourseGroup,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "گروه دوره اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "groups", CourseId],
      });
      await queryClient.invalidateQueries({
        queryKey: ["course", "group", "reserve"],
      });
      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "افزودن گروه ناموفق بود");
    },
  });

  const formik = useFormik({
    initialValues: {
      GroupName: "",
      GroupCapacity: "",
      CourseId: CourseId,
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      createGroup(values);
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
      <ModalHeader toggle={toggle}>افزودن گروه دوره</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="GroupName">
              نام گروه
            </Label>
            <Input
              id="GroupName"
              type="text"
              placeholder="نام گروه را وارد کنید"
              {...formik.getFieldProps("GroupName")}
              invalid={Boolean(
                formik.touched.GroupName && formik.errors.GroupName,
              )}
            />
            <FormFeedback>{formik.errors.GroupName}</FormFeedback>
          </div>

          <div className="mb-1">
            <Label className="fw-bolder" for="GroupCapacity">
              ظرفیت گروه
            </Label>
            <Input
              id="GroupCapacity"
              type="number"
              placeholder="ظرفیت گروه را وارد کنید"
              {...formik.getFieldProps("GroupCapacity")}
              invalid={Boolean(
                formik.touched.GroupCapacity && formik.errors.GroupCapacity,
              )}
            />
            <FormFeedback>{formik.errors.GroupCapacity}</FormFeedback>
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>
          <Button color="primary" type="submit" disabled={isPending}>
            {isPending ? "در حال افزودن..." : "افزودن گروه"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default AddGroupModal;
