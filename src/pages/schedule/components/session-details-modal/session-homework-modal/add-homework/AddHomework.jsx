import { Button, Collapse, Row, Spinner } from "reactstrap";
import { Formik, Form } from "formik";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import FormField from "../../../../../../common/components/form-field-components/form-field/FormField";
import { addSessionHomework } from "../../../../../../core/services/session/session.service";
import { validationSchema } from "./validationSchema";

const initialValues = {
  hwTitle: "",
  hwDescribe: "",
};

const AddHomework = ({ sessionId, onClose, isOpen }) => {
  const queryClient = useQueryClient();

  const { mutateAsync: createHomework } = useMutation({
    mutationFn: addSessionHomework,
  });

  const handleAddHomework = async (values) => {
    try {
      const response = await createHomework({
        sessionId,
        hwTitle: values.hwTitle.trim(),
        hwDescribe: values.hwDescribe.trim(),
      });

      toast.success(response?.data?.message);

      await queryClient.invalidateQueries({
        queryKey: ["sessions", "homework", sessionId],
      });

      onClose();
    } catch (error) {
      toast.error(error?.response?.data?.message ?? "خطا در افزودن تکلیف");
    }
  };

  return (
    <Collapse isOpen={isOpen} className="border rounded p-2 mb-2">
      <h5 className="mb-1">ایجاد تکلیف جدید</h5>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleAddHomework}
      >
        {({ isSubmitting }) => (
          <Form>
            <Row className="gy-1">
              <FormField
                md={12}
                name="hwTitle"
                labelText="عنوان تکلیف"
                placeholder="عنوان تکلیف را وارد کنید"
                disabled={isSubmitting}
              />
              <FormField
                md={12}
                name="hwDescribe"
                labelText="توضیحات تکلیف"
                type="textarea"
                rows={4}
                placeholder="توضیحات تکلیف را وارد کنید"
                disabled={isSubmitting}
              />
            </Row>
            <div className="d-flex gap-1 mt-2">
              <Button color="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting && <Spinner size="sm" className="me-50" />}
                ثبت تکلیف
              </Button>
              <Button
                color="secondary"
                outline
                type="button"
                disabled={isSubmitting}
                onClick={onClose}
              >
                انصراف
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </Collapse>
  );
};

export default AddHomework;
