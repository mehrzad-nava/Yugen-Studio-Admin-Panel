import { Form, Formik } from "formik";
import Wizard from "@components/wizard";
import { Button, Card, CardBody, Modal, ModalBody, Spinner } from "reactstrap";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, X } from "react-feather";

const BuildForm = ({
  steps,
  breadCrumbsTitle,
  breadCrumbsOrigin,
  setStepper,
  handleSubmit,
  initialValues,
  validationSchema,
  isPending = false,
  isError = false,
  cancelPath,
}) => {
  const wizardRef = useRef(null);

  const navigate = useNavigate();

  const [cancelModal, setCancelModal] = useState(false);

  const toggleCancelModal = () => {
    setCancelModal((prev) => !prev);
  };

  const handleCancel = (dirty) => {
    if (dirty) {
      setCancelModal(true);
    } else {
      navigate(cancelPath);
    }
  };

  return (
    <>
      <Modal isOpen={cancelModal} toggle={toggleCancelModal} centered>
        <ModalBody className="text-center p-3">
          <div className="bg-light-warning text-warning rounded-circle p-2 w-auto d-inline-flex mb-2">
            <AlertTriangle size={40} />
          </div>
          <h3 className="fw-bolder mb-1">آیا از خروج مطمئن هستید؟</h3>
          <p className="text-muted mb-2">
            تغییرات شما هنوز ذخیره نشده‌اند. در صورت خروج، تمامی تغییرات از دست
            خواهند رفت.
          </p>
          <div className="d-flex justify-content-center flex-wrap gap-1">
            <Button
              type="button"
              color="secondary"
              outline
              onClick={toggleCancelModal}
            >
              ادامه ویرایش
            </Button>
            <Button
              type="button"
              color="danger"
              onClick={() => navigate(cancelPath)}
            >
              خروج بدون ذخیره
            </Button>
          </div>
        </ModalBody>
      </Modal>

      <BreadCrumbs
        title={breadCrumbsTitle}
        data={[{ title: breadCrumbsOrigin }, { title: breadCrumbsTitle }]}
      />
      {isPending ? (
        <Card>
          <CardBody
            className="d-flex align-items-center justify-content-center"
            style={{ height: 400 }}
          >
            <Spinner
              color="primary"
              style={{ width: "3rem", height: "3rem", borderWidth: "0.3rem" }}
            />
          </CardBody>
        </Card>
      ) : isError ? (
        <p>خطا در دریافت اطلاعات</p>
      ) : (
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ dirty, isSubmitting }) => (
            <Form>
              <div className="mb-1">
                <Button
                  type="button"
                  color="danger"
                  outline
                  disabled={isSubmitting}
                  onClick={() => handleCancel(dirty)}
                >
                  <X size={16} className="me-50" />
                  انصراف
                </Button>
              </div>
              <div className="horizontal-wizard">
                <Wizard ref={wizardRef} steps={steps} instance={setStepper} />
              </div>
            </Form>
          )}
        </Formik>
      )}
    </>
  );
};
export default BuildForm;
