import { useEffect } from "react";
import {
  Row,
  Col,
  Form,
  Button,
  Modal,
  Input,
  Label,
  ModalBody,
  ModalHeader,
  Spinner,
} from "reactstrap";
import Select from "react-select";
import { useForm, Controller } from "react-hook-form";
import { selectThemeColors } from "@utils";
import "@styles/react/libs/react-select/_react-select.scss";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateUser } from "@src/core/services/users/users.service";

const statusOptions = [
  { value: true, label: "فعال" },
  { value: false, label: "غیرفعال" },
];

const genderOptions = [
  { value: true, label: "مرد" },
  { value: false, label: "زن" },
];

const EditUserInfoModal = ({ user, isOpen, toggle }) => {
  const {
    reset,
    control,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      username: "",
      lastName: "",
      firstName: "",
      userAbout: "",
      status: true,
      gmail: "",
      phoneNumber: "",
      nationalCode: "",
      birthDay: "",
      telegramLink: "",
      linkdinProfile: "",
      homeAdderess: "",
      recoveryEmail: "",
      gender: null,
    },
  });

  const queryClient = useQueryClient();

  const { mutate: editUser, isPending: isEditPending } = useMutation({
    mutationFn: updateUser,
    onSuccess: (response) => {
      if (!response.data?.success) {
        toast.error(response.data?.message || "خطا در ویرایش اطلاعات کاربر");
        return;
      }

      toast.success("اطلاعات کاربر با موفقیت ویرایش شد");

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });

      queryClient.invalidateQueries({
        queryKey: ["users"],
      });

      toggle();
    },
    onError: (error) => {
      toast.error(
        error.response?.data?.message || "خطا در ویرایش اطلاعات کاربر",
      );
    },
  });

  const handleReset = () => {
    reset({
      username: user?.userName ?? "",
      lastName: user?.lName ?? "",
      firstName: user?.fName ?? "",
      userAbout: user?.userAbout ?? "",
      status: user?.active ?? true,
      gmail: user?.gmail ?? "",
      phoneNumber: user?.phoneNumber ?? "",
      nationalCode: user?.nationalCode ?? "",
      birthDay: user?.birthDay?.split("T")[0] ?? "",
      telegramLink: user?.telegramLink ?? "",
      linkdinProfile: user?.linkdinProfile ?? "",
      homeAdderess: user?.homeAdderess ?? "",
      recoveryEmail: user?.recoveryEmail ?? "",
      gender: user?.gender ?? null,
    });
  };

  useEffect(() => {
    if (isOpen) handleReset();
  }, [isOpen, user, reset]);

const onSubmit = (data) => {
  editUser({
    user,
    values: data,
  });
};

  return (
    <Modal
      isOpen={isOpen}
      toggle={isEditPending ? undefined : toggle}
      backdrop={isEditPending ? "static" : true}
      keyboard={!isEditPending}
      className="modal-dialog-centered modal-lg"
    >
      <ModalHeader
        className="bg-transparent"
        toggle={isEditPending ? undefined : toggle}
      />
      <ModalBody className="px-sm-5 pt-50 pb-5">
        <div className="text-center mb-2">
          <h1 className="mb-1 font-bold">ویرایش اطلاعات کاربر</h1>
        </div>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <Row className="gy-1 pt-75">
            <Col md={4} xs={12}>
              <Label className="form-label" for="firstName">
                نام
              </Label>
              <Controller
                control={control}
                name="firstName"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="firstName"
                    placeholder="نام"
                    invalid={!!errors.firstName}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="lastName">
                نام خانوادگی
              </Label>
              <Controller
                control={control}
                id="lastName"
                name="lastName"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="lastName"
                    placeholder="Doe"
                    invalid={errors.lastName && true}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="username">
                نام کاربری
              </Label>
              <Controller
                control={control}
                id="username"
                name="username"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="username"
                    placeholder="john.doe.007"
                    invalid={errors.username && true}
                  />
                )}
              />
            </Col>
            <Col xs={12}>
              <Label className="form-label" for="userAbout">
                درباره من
              </Label>
              <Controller
                control={control}
                id="userAbout"
                name="userAbout"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="userAbout"
                    type="textarea"
                    rows={2}
                    placeholder="john.doe.007"
                    invalid={errors.userAbout && true}
                  />
                )}
              />
            </Col>
            <Col xs={12}>
              <Label className="form-label" for="gmail">
                ایمیل
              </Label>
              <Controller
                control={control}
                name="gmail"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="gmail"
                    type="email"
                    placeholder="ایمیل"
                    invalid={!!errors.gmail}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="status">
                وضعیت:
              </Label>
              <Controller
                name="status"
                control={control}
                render={({ field }) => (
                  <Select
                    id="status"
                    isClearable={false}
                    className="react-select"
                    classNamePrefix="select"
                    options={statusOptions}
                    theme={selectThemeColors}
                    value={statusOptions.find(
                      (option) => option.value === field.value,
                    )}
                    onChange={(option) => field.onChange(option.value)}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="gender">
                جنسیت
              </Label>
              <Controller
                name="gender"
                control={control}
                render={({ field }) => (
                  <Select
                    inputId="gender"
                    isClearable={false}
                    className="react-select"
                    classNamePrefix="select"
                    options={genderOptions}
                    theme={selectThemeColors}
                    value={genderOptions.find(
                      (option) => option.value === field.value,
                    )}
                    onChange={(option) => field.onChange(option.value)}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="phoneNumber">
                شماره تلفن
              </Label>
              <Controller
                control={control}
                name="phoneNumber"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="phoneNumber"
                    type="tel"
                    placeholder="شماره تلفن"
                    invalid={!!errors.phoneNumber}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="nationalCode">
                کد ملی
              </Label>
              <Controller
                control={control}
                name="nationalCode"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="nationalCode"
                    placeholder="کد ملی"
                    invalid={!!errors.nationalCode}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="birthDay">
                تاریخ تولد
              </Label>
              <Controller
                control={control}
                name="birthDay"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="birthDay"
                    type="date"
                    invalid={!!errors.birthDay}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="telegramLink">
                آیدی تلگرام
              </Label>
              <Controller
                control={control}
                name="telegramLink"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="telegramLink"
                    placeholder="آیدی تلگرام"
                    invalid={!!errors.telegramLink}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="linkdinProfile">
                لینکدین
              </Label>
              <Controller
                control={control}
                name="linkdinProfile"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="linkdinProfile"
                    placeholder="لینک لینکدین"
                    invalid={!!errors.linkdinProfile}
                  />
                )}
              />
            </Col>
            <Col md={4} xs={12}>
              <Label className="form-label" for="recoveryEmail">
                ایمیل بازیابی
              </Label>
              <Controller
                control={control}
                name="recoveryEmail"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="recoveryEmail"
                    type="email"
                    placeholder="ایمیل بازیابی"
                    invalid={!!errors.recoveryEmail}
                  />
                )}
              />
            </Col>
            <Col xs={12}>
              <Label className="form-label" for="homeAdderess">
                آدرس محل سکونت
              </Label>
              <Controller
                control={control}
                name="homeAdderess"
                render={({ field }) => (
                  <Input
                    {...field}
                    id="homeAdderess"
                    type="textarea"
                    rows={2}
                    placeholder="آدرس محل سکونت"
                    invalid={!!errors.homeAdderess}
                  />
                )}
              />
            </Col>

            <Col xs={12} className="text-center mt-2 pt-50">
              <Button
                type="submit"
                className="me-1"
                color="primary"
                disabled={isEditPending || !user?.id}
              >
                {isEditPending ? (
                  <>
                    <Spinner size="sm" className="me-50" />
                    در حال ذخیره...
                  </>
                ) : (
                  "ذخیره تغییرات"
                )}
              </Button>

              <Button
                type="button"
                color="secondary"
                outline
                disabled={isEditPending}
                onClick={() => {
                  handleReset();
                  toggle();
                }}
              >
                انصراف
              </Button>
            </Col>
          </Row>
        </Form>
      </ModalBody>
    </Modal>
  );
};

export default EditUserInfoModal;
