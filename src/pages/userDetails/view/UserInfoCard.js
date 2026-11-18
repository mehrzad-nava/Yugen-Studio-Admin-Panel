// ** React Imports
import { useState, Fragment } from "react";

// ** Reactstrap Imports
import {
  Row,
  Col,
  Card,
  Form,
  CardBody,
  Button,
  Badge,
  Modal,
  Input,
  Label,
  ModalBody,
  ModalHeader,
  Spinner,
} from "reactstrap";

// ** Third Party Components
import Swal from "sweetalert2";
import Select from "react-select";
import { Check, Briefcase, X } from "react-feather";
import { useForm, Controller } from "react-hook-form";
import withReactContent from "sweetalert2-react-content";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Utils
import { selectThemeColors } from "@utils";

// ** Styles
import "@styles/react/libs/react-select/_react-select.scss";

const roleColors = {
  superadmin: "light-info",
  admin: "light-danger",
  teacher: "light-success",
  student: "light-primary",
};

const statusColors = {
  active: "light-success",
  inactive: "light-secondary",
};

const statusOptions = [
  { value: true, label: "فعال" },
  { value: false, label: "غیرفعال" },
];

const genderOptions = [
  { value: true, label: "مرد" },
  { value: false, label: "زن" },
];

const countryOptions = [
  { value: "uk", label: "UK" },
  { value: "usa", label: "USA" },
  { value: "france", label: "France" },
  { value: "russia", label: "Russia" },
  { value: "canada", label: "Canada" },
];

const languageOptions = [
  { value: "english", label: "English" },
  { value: "spanish", label: "Spanish" },
  { value: "french", label: "French" },
  { value: "german", label: "German" },
  { value: "dutch", label: "Dutch" },
];

const MySwal = withReactContent(Swal);

const UserInfoCard = ({ user, isPending }) => {
  // ** State
  const [show, setShow] = useState(false);
  const userRolesLength = user?.roles.length;

  // ** Hook
  const {
    reset,
    control,
    setError,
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

  // ** render user img
  const renderUserImg = () => {
    if (user !== null && user?.currentPictureAddress?.length) {
      return (
        <img
          height="110"
          width="110"
          alt="user-avatar"
          src={user?.currentPictureAddress}
          className="img-fluid rounded mt-3 mb-2 object-fit-cover"
        />
      );
    } else {
      return (
        <Avatar
          initials
          color={"light-primary"}
          className="rounded mt-3 mb-2"
          imgClassName="object-fit-cover"
          content={
            user?.fName && user?.lName ? `${user?.fName} ${user?.lName}` : ""
          }
          contentStyles={{
            borderRadius: 0,
            fontSize: "calc(48px)",
            width: "100%",
            height: "100%",
          }}
          style={{
            height: "110px",
            width: "110px",
          }}
        />
      );
    }
  };

  const onSubmit = (data) => {
    console.log(data);
  };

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

  const handleSuspendedClick = () => {
    return MySwal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert user!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Suspend user!",
      customClass: {
        confirmButton: "btn btn-primary",
        cancelButton: "btn btn-outline-danger ms-1",
      },
      buttonsStyling: false,
    }).then(function (result) {
      if (result.value) {
        MySwal.fire({
          icon: "success",
          title: "Suspended!",
          text: "User has been suspended.",
          customClass: {
            confirmButton: "btn btn-success",
          },
        });
      } else if (result.dismiss === MySwal.DismissReason.cancel) {
        MySwal.fire({
          title: "Cancelled",
          text: "Cancelled Suspension :)",
          icon: "error",
          customClass: {
            confirmButton: "btn btn-success",
          },
        });
      }
    });
  };

  return (
    <Fragment>
      <Card>
        <CardBody>
          <div className="user-avatar-section">
            <div className="d-flex align-items-center flex-column">
              {renderUserImg()}
              <div className="d-flex flex-column align-items-center text-center">
                <div className="user-info">
                  <h4>
                    {user !== null && user
                      ? `${user?.fName} ${user?.lName}`
                      : "Eleanor Aguilar"}
                  </h4>
                  {user !== null && user
                    ? user?.roles.map((role, index) => (
                        <Badge
                          key={index}
                          color={roleColors[role.roleName]}
                          className="text-capitalize me-1"
                        >
                          {role.roleName}
                        </Badge>
                      ))
                    : null}
                </div>
              </div>
            </div>
          </div>
          <h4 className="fw-bolder border-bottom pb-50 mb-1">Description</h4>
          <div className="info-container mb-1">
            <span>{user?.userAbout}</span>
          </div>
          <h4 className="fw-bolder border-bottom pb-50 mb-1">Details</h4>
          <div className="info-container">
            {user !== null && user ? (
              <ul className="list-unstyled">
                <li className="mb-75">
                  <span className="fw-bolder me-25">نام کاربری:</span>
                  <span>{user?.userName || "کاربر نام کاربری ندارد"}</span>
                </li>
                <li className="mb-75">
                  <span className="fw-bolder me-25">ایمیل:</span>
                  <span>{user?.gmail}</span>
                </li>
                <li className="mb-75">
                  <span className="fw-bolder me-25">وضعیت:</span>
                  <Badge
                    className="text-capitalize"
                    color={
                      statusColors[user?.active ? "active" : "inactive"] ?? null
                    }
                  >
                    {user?.active ? "Active" : "Inactive"}
                  </Badge>
                </li>
                <li className="mb-75">
                  <span className="fw-bolder me-25">نقش:</span>
                  {user !== null && user
                    ? user?.roles.map((role, index) => (
                        <span key={index} className="text-capitalize">
                          {index === userRolesLength - 1
                            ? `${role.roleName}`
                            : `${role.roleName}, `}
                        </span>
                      ))
                    : null}
                </li>
                <li className="mb-75">
                  <span className="fw-bolder me-25">زبان:</span>
                  <span>English</span>
                </li>
                <li className="mb-75">
                  <span className="fw-bolder me-25">کشور:</span>
                  <span>Iran</span>
                </li>
              </ul>
            ) : null}
          </div>
          <div className="d-flex justify-content-center pt-2">
            <Button
              color="primary"
              disabled={isPending || !user}
              onClick={() => {
                handleReset();
                setShow(true);
              }}
            >
              ویرایش
            </Button>
            <Button
              className="ms-1"
              color="danger"
              outline
              onClick={handleSuspendedClick}
            >
              بن کردن
            </Button>
          </div>
        </CardBody>
      </Card>
      <Modal
        isOpen={show}
        toggle={() => setShow(!show)}
        className="modal-dialog-centered modal-lg"
      >
        <ModalHeader
          className="bg-transparent"
          toggle={() => setShow(!show)}
        ></ModalHeader>
        <ModalBody className="px-sm-5 pt-50 pb-5">
          <div className="text-center mb-2">
            <h1 className="mb-1 font-bold">ویرایش اطلاعات کاربر</h1>
          </div>
          <Form onSubmit={handleSubmit(onSubmit)}>
            <Row className="gy-1 pt-75">
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
              <Col md={6} xs={12}>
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
                <Button type="submit" className="me-1" color="primary">
                  Submit
                </Button>
                <Button
                  type="reset"
                  color="secondary"
                  outline
                  onClick={() => {
                    handleReset();
                    setShow(false);
                  }}
                >
                  Discard
                </Button>
              </Col>
            </Row>
          </Form>
        </ModalBody>
      </Modal>
    </Fragment>
  );
};

export default UserInfoCard;
