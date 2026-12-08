import { useState } from "react";
import { Card, CardBody, Button, Badge } from "reactstrap";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import Avatar from "@components/avatar";
import EditUserInfoModal from "./EditUserInfoModal";
import SendNotificationModal from "./SendNotificationModal";
import { Bell } from "react-feather";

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

const MySwal = withReactContent(Swal);

const UserInfoCard = ({ user, isPending }) => {
  const [show, setShow] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const userRolesLength = user?.roles?.length ?? 0;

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
    <>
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
          <h4 className="fw-bolder border-bottom pb-50 my-1">Description</h4>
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
          <div className="d-flex flex-column gap-1 pt-2">
            <div className="d-flex gap-1">
              <Button
                color="primary"
                className="flex-fill text-nowrap"
                disabled={isPending || !user}
                onClick={() => setShow(true)}
              >
                ویرایش
              </Button>
              <Button
                color="danger"
                outline
                className="flex-fill text-nowrap"
                disabled={isPending || !user}
                onClick={handleSuspendedClick}
              >
                بن کردن
              </Button>
            </div>
            <Button
              color="primary"
              outline
              block
              disabled={isPending || !user}
              onClick={() => setShowNotification(true)}
            >
              <Bell size={16} className="me-50" />
              ارسال اعلان
            </Button>
          </div>
        </CardBody>
      </Card>
      <EditUserInfoModal
        user={user}
        isOpen={show}
        toggle={() => setShow(false)}
      />
      <SendNotificationModal
        user={user}
        isOpen={showNotification}
        toggle={() => setShowNotification(false)}
      />
    </>
  );
};

export default UserInfoCard;
