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
import { FormikProvider, useFormik } from "formik";
import * as Yup from "yup";
import Select from "react-select";
import { selectThemeColors } from "@utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  createAssistanceWork,
  updateAssistanceWorkWithId,
} from "../../../../../../core/services/assistance/assistance.service";
import toast from "react-hot-toast";
import DateFormField from "@src/common/components/form-field-components/form-date-field/DateFormField";

const validationSchema = Yup.object({
  worktitle: Yup.string().trim().required("عنوان وظیفه الزامی است"),
  workDescribe: Yup.string().trim().required("توضیحات الزامی است"),
  assistanceId: Yup.string().required("انتخاب دستیار الزامی است"),
  workDate: Yup.date().required("تاریخ الزامی است"),
});

const AssistantWorkModal = ({ open, toggle, work, courseAssistants }) => {
  const isEdit = Boolean(work);

  const queryClient = useQueryClient();
  const { mutate: saveWork, isPending } = useMutation({
    mutationFn: isEdit ? updateAssistanceWorkWithId : createAssistanceWork,
    onSuccess: async (response) => {
      toast.success(response?.data?.message || "تغییرات ذخیره شد");

      await queryClient.invalidateQueries({
        queryKey: ["course", "assistantWorks"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message || "ذخیره تغییرات ناموفق بود");
    },
  });

  const assistantOptions = courseAssistants.map((el) => ({
    label: el.assistanceName,
    value: el.id,
  }));

  const formik = useFormik({
    initialValues: {
      worktitle: work?.worktitle ?? "",
      workDescribe: work?.workDescribe ?? "",
      assistanceId: work?.assistanceId ?? "",
      workDate: work?.workDate ?? "",
    },
    validationSchema,
    enableReinitialize: true,
    onSubmit: (values) => {
      const data = { ...values };
      if (isEdit) data.id = work.id;

      saveWork(data);
    },
  });

  return (
    <Modal isOpen={open} toggle={toggle} centered>
      <ModalHeader toggle={toggle}>
        {isEdit ? "ویرایش وظیفه" : "افزودن وظیفه"}
      </ModalHeader>

      <FormikProvider value={formik}>
        <Form onSubmit={formik.handleSubmit}>
          <ModalBody>
            <div className="mb-2">
              <Label className="fw-bolder">عنوان وظیفه</Label>
              <Input
                placeholder="عنوان وظیفه را وارد کنید"
                {...formik.getFieldProps("worktitle")}
                invalid={Boolean(
                  formik.touched.worktitle && formik.errors.worktitle,
                )}
              />
              <FormFeedback>{formik.errors.worktitle}</FormFeedback>
            </div>

            <div className="mb-2">
              <Label className="fw-bolder">انتخاب دستیار</Label>
              <Select
                theme={selectThemeColors}
                className="react-select"
                classNamePrefix="select"
                options={assistantOptions}
                value={
                  assistantOptions.find(
                    (el) => el.value === formik.values.assistanceId,
                  ) ?? null
                }
                onChange={(option) =>
                  formik.setFieldValue("assistanceId", option.value)
                }
                placeholder="انتخاب دستیار..."
                isDisabled={isPending}
              />
              {formik.touched.assistanceId && formik.errors.assistanceId && (
                <small className="text-danger">
                  {formik.errors.assistanceId}
                </small>
              )}
            </div>

            <div className="mb-2">
              <Label className="fw-bolder">توضیحات وظیفه</Label>
              <Input
                type="textarea"
                rows={4}
                placeholder="توضیحات وظیفه را وارد کنید"
                {...formik.getFieldProps("workDescribe")}
                invalid={Boolean(
                  formik.touched.workDescribe && formik.errors.workDescribe,
                )}
              />
              <FormFeedback>{formik.errors.workDescribe}</FormFeedback>
            </div>

            <div className="d-flex justify-content-center">
              <DateFormField labelText="تاریخ وظیفه" name="workDate" />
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
              type="submit"
              color="primary"
              disabled={isPending || (isEdit && !formik.dirty)}
            >
              {isPending
                ? "در حال ذخیره..."
                : isEdit
                ? "ذخیره تغییرات"
                : "افزودن وظیفه"}
            </Button>
          </ModalFooter>
        </Form>
      </FormikProvider>
    </Modal>
  );
};

export default AssistantWorkModal;
