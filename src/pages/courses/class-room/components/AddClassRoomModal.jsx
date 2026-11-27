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
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import { getBuildingList } from "../../../../core/services/department/department.service";
import { createClassroom } from "../../../../core/services/classroom/classroom.service";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  classRoomName: Yup.string().trim().required("نام کلاس الزامی است"),
  capacity: Yup.number()
    .typeError("ظرفیت باید عدد باشد")
    .integer("ظرفیت باید عدد صحیح باشد")
    .min(1, "ظرفیت باید حداقل یک نفر باشد")
    .required("ظرفیت کلاس الزامی است"),
  buildingId: Yup.string().required("انتخاب ساختمان الزامی است"),
});

const AddClassRoomModal = ({ open, toggle }) => {
  const { data: buildings, isPending } = useQuery({
    queryKey: ["building", "list"],
    queryFn: getBuildingList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const queryClient = useQueryClient();
  const { mutate: addClassRoom, isPending: isAdding } = useMutation({
    mutationFn: createClassroom,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "کلاس با موفقیت اضافه شد");
      await queryClient.invalidateQueries({
        queryKey: ["classroom", "list"],
      });
      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "افزودن کلاس ناموفق بود");
    },
  });

  const options =
    buildings?.map((building) => ({
      label: `${building.buildingName} (طبقه ${building.floor})`,
      value: building.id,
    })) ?? [];

  const formik = useFormik({
    initialValues: {
      classRoomName: "",
      capacity: "",
      buildingId: "",
    },
    validationSchema,
    onSubmit: (values) => {
      addClassRoom(values);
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
      <ModalHeader toggle={toggle}>افزودن کلاس</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="classRoomName">
              نام کلاس
            </Label>
            <Input
              id="classRoomName"
              type="text"
              placeholder="نام کلاس را وارد کنید"
              {...formik.getFieldProps("classRoomName")}
              invalid={Boolean(
                formik.touched.classRoomName && formik.errors.classRoomName,
              )}
            />
            <FormFeedback>{formik.errors.classRoomName}</FormFeedback>
          </div>

          <div className="mb-2">
            <Label className="fw-bolder" for="capacity">
              ظرفیت کلاس
            </Label>
            <Input
              id="capacity"
              type="number"
              placeholder="ظرفیت کلاس را وارد کنید"
              {...formik.getFieldProps("capacity")}
              invalid={Boolean(
                formik.touched.capacity && formik.errors.capacity,
              )}
            />
            <FormFeedback>{formik.errors.capacity}</FormFeedback>
          </div>

          <div className="mb-1">
            <Label className="fw-bolder">ساختمان</Label>
            <Select
              theme={selectThemeColors}
              className="react-select"
              classNamePrefix="select"
              options={options}
              onChange={(option) =>
                formik.setFieldValue("buildingId", option?.value ?? "")
              }
              isLoading={isPending}
              isDisabled={isAdding}
              placeholder="ساختمان را انتخاب کنید"
            />

            {formik.touched.buildingId && formik.errors.buildingId && (
              <small className="text-danger">{formik.errors.buildingId}</small>
            )}
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>

          <Button color="primary" type="submit" disabled={isAdding}>
            {isAdding ? "در حال افزودن..." : "افزودن کلاس"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default AddClassRoomModal;
