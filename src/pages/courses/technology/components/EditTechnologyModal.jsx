import {
  Modal,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  Label,
  Input,
} from "reactstrap";
import { UploadCloud, X } from "react-feather";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateTechnology } from "../../../../core/services/technology/technology.service";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Form, FormFeedback } from "reactstrap";
import toast from "react-hot-toast";

const validationSchema = Yup.object({
  techName: Yup.string().trim().required("نام تکنولوژی الزامی است"),
  describe: Yup.string().trim().required("توضیحات تکنولوژی الزامی است"),
});

const EditTechnologyModal = ({ open, toggle, technology }) => {
  const queryClient = useQueryClient();
  const { mutate: editTechnology, isPending } = useMutation({
    mutationFn: updateTechnology,

    onSuccess: async (response) => {
      toast.success(response?.data?.message || "تکنولوژی ویرایش شد");

      await queryClient.invalidateQueries({
        queryKey: ["technology", "list"],
      });

      toggle();
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "ویرایش ناموفق");
    },
  });

  const formik = useFormik({
    initialValues: {
      id: technology?.id ?? "",
      techName: technology?.techName ?? "",
      describe: technology?.describe ?? "",
      iconAddress: technology?.iconAddress ?? "",
    },
    enableReinitialize: true,
    validationSchema,
    onSubmit: (values) => {
      console.log(values);
      editTechnology(values);
    },
  });

  const [iconFile, setIconFile] = useState(null);
  const handleFile = (file) => {
    if (!file || !file.type.startsWith("image/")) return;

    setIconFile(file);
  };

  return (
    <Modal
      isOpen={open}
      toggle={toggle}
      centered
      size="lg"
      onClosed={() => {
        setIconFile(null);
        formik.resetForm();
      }}
    >
      <ModalHeader toggle={toggle}>ویرایش تکنولوژی</ModalHeader>

      <Form onSubmit={formik.handleSubmit}>
        <ModalBody>
          <div className="mb-2">
            <Label className="fw-bolder">نام تکنولوژی</Label>
            <Input
              type="text"
              placeholder="نام تکنولوژی"
              id="techName"
              {...formik.getFieldProps("techName")}
              invalid={Boolean(
                formik.touched.techName && formik.errors.techName,
              )}
            />
            <FormFeedback>{formik.errors.techName}</FormFeedback>
          </div>

          <div className="mb-2">
            <Label className="fw-bolder">توضیحات تکنولوژی</Label>
            <Input
              id="describe"
              type="textarea"
              rows={3}
              {...formik.getFieldProps("describe")}
              invalid={Boolean(
                formik.touched.describe && formik.errors.describe,
              )}
              placeholder="توضیحات تکنولوژی"
            />
          </div>

          <Input
            id="technologyIcon"
            type="file"
            accept="image/*"
            className="d-none"
            onChange={(e) => handleFile(e.target.files[0])}
          />
          <Label
            for="technologyIcon"
            className="rounded p-3 text-center mb-2 d-block"
            style={{
              border: "2px dashed #7367F0",
              cursor: "pointer",
            }}
          >
            <UploadCloud size={40} className="text-primary mb-1" />
            <h5 className="mb-50">{iconFile ? iconFile.name : "کلیک کنید"}</h5>

            <small className="text-muted">
              {iconFile
                ? "تصویر انتخاب شد"
                : "تصویر مورد نظر خود را انتخاب کنید"}
            </small>
          </Label>

          {(iconFile || technology?.iconAddress) && (
            <div className="d-flex justify-content-between align-items-center border rounded p-1">
              <div className="d-flex align-items-center gap-1">
                <img
                  src={
                    iconFile
                      ? URL.createObjectURL(iconFile)
                      : technology?.iconAddress
                  }
                  alt={technology.techName}
                  width={40}
                  height={40}
                  style={{ objectFit: "contain" }}
                />

                <span className="text-muted">
                  {iconFile ? "تصویر انتخاب شده" : "تصویر فعلی تکنولوژی"}
                </span>
              </div>
              {iconFile && (
                <Button
                  color="danger"
                  outline
                  size="sm"
                  className="btn-icon"
                  type="button"
                  onClick={() => setIconFile(null)}
                >
                  <X size={16} />
                </Button>
              )}
            </div>
          )}
        </ModalBody>

        <ModalFooter className="d-flex justify-content-between">
          <Button type="button" color="secondary" outline onClick={toggle}>
            انصراف
          </Button>

          <Button type="submit" color="primary" disabled={isPending}>
            ذخیره
          </Button>
        </ModalFooter>
      </Form>
    </Modal>
  );
};

export default EditTechnologyModal;
