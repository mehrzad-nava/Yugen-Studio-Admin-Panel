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
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getBuildingList,
  updateDepartment,
} from "../../../../core/services/department/department.service";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  depName: Yup.string().trim().required("نام دپارتمان الزامی است"),
  buildingId: Yup.string().required("انتخاب ساختمان الزامی است"),
});

const EditDepartmentModal = ({ open, toggle, department }) => {
  const { data: buildings, isPending } = useQuery({
    queryKey: ["building", "list"],
    queryFn: getBuildingList,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 10,
  });

  const buildingOptions =
    buildings?.map((building) => ({
      value: building.id,
      label: `${building.buildingName} (طبقه ${building.floor})`,
    })) ?? [];

  const queryClient = useQueryClient();

  const { mutate: editDepartment, isPending: isEditPending } = useMutation({
    mutationFn: updateDepartment,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "دپارتمان ویرایش شد");
      await queryClient.invalidateQueries({
        queryKey: ["department", "list"],
      });
      toggle();
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ویرایش دپارتمان ناموفق بود",
      );
    },
  });

  const formik = useFormik({
    initialValues: {
      id: department?.id ?? "",
      depName: department?.depName ?? "",
      buildingId: department?.buildingId ?? "",
    },

    enableReinitialize: true,
    validationSchema,

    onSubmit: (values) => {
      editDepartment(values);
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
      <ModalHeader toggle={toggle}>ویرایش دپارتمان</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder" for="depName">
              نام دپارتمان
            </Label>
            <Input
              id="depName"
              type="text"
              placeholder="نام دپارتمان را وارد کنید"
              {...formik.getFieldProps("depName")}
              invalid={Boolean(formik.touched.depName && formik.errors.depName)}
            />
            <FormFeedback>{formik.errors.depName}</FormFeedback>
          </div>

          <div className="mb-1">
            <Label className="fw-bolder" for="buildingId">
              ساختمان
            </Label>
            <Select
              inputId="buildingId"
              isClearable={false}
              className="react-select"
              classNamePrefix="select"
              options={buildingOptions}
              theme={selectThemeColors}
              placeholder="ساختمان را انتخاب کنید"
              isLoading={isPending}
              isDisabled={isPending}
              value={
                buildingOptions.find(
                  (option) => option.value === formik.values.buildingId,
                ) ?? null
              }
              onChange={(option) =>
                formik.setFieldValue("buildingId", option?.value ?? "")
              }
            />
            {formik.touched.buildingId && formik.errors.buildingId && (
              <FormFeedback className="d-block">
                {formik.errors.buildingId}
              </FormFeedback>
            )}
          </div>
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>

          <Button
            color="primary"
            type="submit"
            disabled={isPending || isEditPending}
          >
            {isEditPending ? "در حال ذخیره..." : "ذخیره تغییرات"}
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default EditDepartmentModal;
