import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Spinner,
  Row,
  Label,
  Input,
  FormFeedback,
} from "reactstrap";

import { Formik, Form } from "formik";
import { UploadCloud, Link, FileText, X } from "react-feather";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

import {
  addSessionFile,
  addSessionFileWithUrl,
} from "../../../../../core/services/session/session.service";

import FormField from "../../../../../common/components/form-field-components/form-field/FormField";

import { validationSchema } from "./validationSchema";
import { useRef } from "react";

const initialValues = {
  mode: "upload",
  files: [],
  url: "",
};

const AddSessionFileModal = ({ open, toggle, sessionId }) => {
  const fileInputRef = useRef(null);

  const queryClient = useQueryClient();

  const { mutateAsync: addFile } = useMutation({
    mutationFn: (values) =>
      values.mode === "upload"
        ? addSessionFile({
            sessionId,
            files: values.files,
          })
        : addSessionFileWithUrl({
            sessionId,
            url: values.url.trim(),
          }),
  });

  const handleAddFile = async (values) => {
    try {
      const response = await addFile(values);

      toast.success(response?.data?.message ?? "فایل با موفقیت اضافه شد");

      await queryClient.invalidateQueries({
        queryKey: ["sessions", "details", sessionId],
      });

      toggle();
    } catch (error) {
      toast.error(error?.response?.data?.message ?? "خطا در افزودن فایل");
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleAddFile}
    >
      {({
        values,
        errors,
        touched,
        setFieldValue,
        setFieldTouched,
        submitCount,
        isSubmitting,
      }) => (
        <Modal
          isOpen={open}
          toggle={isSubmitting ? undefined : toggle}
          backdrop={isSubmitting ? "static" : true}
          keyboard={!isSubmitting}
          centered
        >
          <ModalHeader toggle={isSubmitting ? undefined : toggle}>
            افزودن فایل جلسه
          </ModalHeader>

          <Form>
            <ModalBody>
              <div className="d-flex gap-1 mb-2">
                <Button
                  type="button"
                  color="primary"
                  outline={values.mode !== "upload"}
                  className="flex-fill"
                  disabled={isSubmitting}
                  onClick={() => setFieldValue("mode", "upload")}
                >
                  <UploadCloud size={16} className="me-50" />
                  آپلود فایل
                </Button>

                <Button
                  type="button"
                  color="primary"
                  outline={values.mode !== "url"}
                  className="flex-fill"
                  disabled={isSubmitting}
                  onClick={() => setFieldValue("mode", "url")}
                >
                  <Link size={16} className="me-50" />
                  افزودن لینک
                </Button>
              </div>

              {values.mode === "upload" ? (
                <div>
                  <Label className="form-label">انتخاب فایل‌های جلسه</Label>
                  <Input
                    innerRef={fileInputRef}
                    type="file"
                    multiple
                    name="session-files"
                    className="visually-hidden"
                    disabled={isSubmitting}
                    invalid={
                      (submitCount > 0 || values.files.length > 0) &&
                      !!errors.files
                    }
                    // onBlur={() => setFieldTouched("files", true)}
                    onChange={(e) => {
                      const selectedFiles = Array.from(e.target.files);
                      setFieldValue("files", [
                        ...values.files,
                        ...selectedFiles,
                      ]);
                      e.target.value = "";
                    }}
                  />
                  <Button
                    type="button"
                    color="primary"
                    outline
                    disabled={isSubmitting}
                    onClick={() => fileInputRef.current?.click()}
                    className="w-100 p-2 d-flex flex-column align-items-center gap-1"
                  >
                    <UploadCloud size={30} />
                    <span>انتخاب فایل‌ها</span>
                    <small className="text-muted">
                      {values.files.length > 0
                        ? `${values.files.length} فایل انتخاب شده`
                        : "برای انتخاب فایل کلیک کنید"}
                    </small>
                  </Button>
                  {(submitCount > 0 || values.files.length > 0) &&
                    errors.files && (
                      <small className="text-danger d-block">
                        {errors.files}
                      </small>
                    )}

                  {values.files?.length > 0 && (
                    <div className="mt-1">
                      <small className="text-muted">
                        {values.files.length} فایل انتخاب شده
                      </small>
                      <div className="d-flex flex-column gap-1 mt-1">
                        {values.files.map((file, index) => (
                          <div
                            key={index}
                            className="d-flex align-items-center gap-1 border rounded p-1"
                          >
                            <FileText
                              size={24}
                              className="text-primary flex-shrink-0"
                            />
                            <div className="flex-grow-1 text-break">
                              <div>{file.name}</div>
                            </div>
                            <Button
                              type="button"
                              color="flat-danger"
                              className="btn-icon flex-shrink-0"
                              disabled={isSubmitting}
                              aria-label={`حذف ${file.name}`}
                              onClick={() =>
                                setFieldValue(
                                  "files",
                                  values.files.filter((_, i) => i !== index),
                                )
                              }
                            >
                              <X size={18} />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Row className="gy-1">
                  <FormField
                    md={12}
                    name="url"
                    labelText="آدرس فایل"
                    placeholder="https://example.com/file.pdf"
                    disabled={isSubmitting}
                  />
                </Row>
              )}
            </ModalBody>

            <ModalFooter className="justify-content-between">
              <Button color="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting && <Spinner size="sm" className="me-50" />}
                افزودن فایل
              </Button>

              <Button
                color="secondary"
                outline
                type="button"
                onClick={toggle}
                disabled={isSubmitting}
              >
                انصراف
              </Button>
            </ModalFooter>
          </Form>
        </Modal>
      )}
    </Formik>
  );
};

export default AddSessionFileModal;
