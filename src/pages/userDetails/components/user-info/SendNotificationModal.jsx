import { useState } from "react";
import {
  Modal,
  ModalHeader,
  ModalBody,
  Input,
  Label,
  Button,
  Spinner,
  Form,
} from "reactstrap";
import { Send } from "react-feather";
import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { sendNotification } from "../../../../core/services/users/users.service";

const SendNotificationModal = ({ user, isOpen, toggle }) => {
  const [message, setMessage] = useState("");

  const { mutate: send, isPending } = useMutation({
    mutationFn: sendNotification,
    onSuccess: (response) => {
      if (response.data?.success === false) {
        toast.error(response.data.message || "خطا در ارسال اعلان");
        return;
      }

      toast.success("اعلان با موفقیت ارسال شد");
      setMessage("");
      toggle();
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "خطا در ارسال اعلان",
      );
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!message.trim() || !user?.id || isPending) return;

    send({
      userId: user.id,
      message: message.trim(),
    });
  };

  const handleClose = () => {
    if (isPending) return;

    setMessage("");
    toggle();
  };

  return (
    <Modal
      isOpen={isOpen}
      toggle={handleClose}
      backdrop={isPending ? "static" : true}
      keyboard={!isPending}
      className="modal-dialog-centered"
    >
      <ModalHeader
        className="bg-transparent"
        toggle={isPending ? undefined : handleClose}
      />

      <ModalBody className="px-sm-3 pt-50 pb-3">
        <div className="text-center mb-2">
          <h3 className="fw-bold">ارسال اعلان</h3>

          <p className="text-muted">
            ارسال اعلان به {user?.fName} {user?.lName}
          </p>
        </div>

        <Form onSubmit={handleSubmit}>
          <div className="mb-2">
            <Label className="form-label" for="message">
              متن اعلان
            </Label>

            <Input
              id="message"
              type="textarea"
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="متن اعلان را وارد کنید..."
              disabled={isPending}
            />
          </div>

          <div className="d-flex justify-content-center gap-1">
            <Button
              type="submit"
              color="primary"
              disabled={!message.trim() || !user?.id || isPending}
            >
              {isPending ? (
                <Spinner size="sm" className="me-50" />
              ) : (
                <Send size={14} className="me-50" />
              )}
              {isPending ? "در حال ارسال..." : "ارسال اعلان"}
            </Button>

            <Button
              type="button"
              color="secondary"
              outline
              disabled={isPending}
              onClick={handleClose}
            >
              انصراف
            </Button>
          </div>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default SendNotificationModal;