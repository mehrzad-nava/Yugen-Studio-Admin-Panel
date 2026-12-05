// ** Custom Components
import Avatar from "@components/avatar";

// ** Third Party Components
import classnames from "classnames";
import PerfectScrollbar from "react-perfect-scrollbar";

// ** Reactstrap Imports
import {
  X,
  Mail,
  PhoneCall,
  Clock,
  Tag,
  Star,
  Image,
  Trash,
  Slash,
} from "react-feather";
import { getUserDetails } from "../../../core/services/users/users.service";
import { useQuery } from "@tanstack/react-query";
import { dateConversion } from "../../../utility/utils/dateConversion";

const UserProfileSidebar = (props) => {
  // ** Props
  const { user, handleUserSidebarRight, userSidebarRight } = props;

  const {
    data: userDetails,
    isLoading,
    isError,
  } = useQuery({
    queryFn: () => getUserDetails(user?.id),
    queryKey: ["user", "details", user?.id],
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
    enabled: userSidebarRight && Boolean(user?.id),
  });

  const fullName =
    `${userDetails?.fName || ""} ${userDetails?.lName || ""}`.trim() ||
    "کاربر آکادمی";

  console.log(userDetails);

  return (
    <div
      className={classnames("user-profile-sidebar", {
        show: userSidebarRight === true,
      })}
    >
      <header className="user-profile-header">
        <span className="close-icon" onClick={handleUserSidebarRight}>
          <X size={14} />
        </span>

        <div className="header-profile-sidebar">
          {isLoading ? (
            <span>در حال دریافت اطلاعات...</span>
          ) : isError ? (
            <span>خطا در دریافت اطلاعات</span>
          ) : userDetails ? (
            <>
              <Avatar
                className="box-shadow-1 avatar-border"
                size="xl"
                img={userDetails.currentPictureAddress || undefined}
                content={fullName}
                initials
                imgHeight="70"
                imgWidth="70"
                imgClassName="object-fit-cover"
              />

              <h4 className="chat-user-name">{fullName}</h4>

              <span className="user-post">
                {userDetails.active ? "حساب فعال" : "حساب غیرفعال"}
              </span>
            </>
          ) : null}
        </div>
      </header>

      <PerfectScrollbar
        className="user-profile-sidebar-area"
        options={{ wheelPropagation: false }}
      >
        {userDetails && (
          <>
            <h6 className="section-label mb-1">درباره کاربر</h6>

            <p>{userDetails.userAbout || "خالی."}</p>

            <div className="personal-info">
              <h6 className="section-label mb-1 mt-3">اطلاعات شخصی</h6>

              <ul className="list-unstyled">
                <li className="mb-1">
                  <Mail className="me-75" size={17} />
                  <span className="align-middle text-break">
                    {userDetails.gmail || "ثبت نشده"}
                  </span>
                </li>

                <li className="mb-1">
                  <PhoneCall className="me-50" size={17} />
                  <span className="align-middle">
                    {userDetails.phoneNumber || "ثبت نشده"}
                  </span>
                </li>

                <li>
                  <Clock className="me-50" size={17} />
                  <span className="align-middle">
                    عضویت: {dateConversion(userDetails.insertDate)}
                  </span>
                </li>
              </ul>
            </div>
          </>
        )}
      </PerfectScrollbar>
    </div>
  );
};

export default UserProfileSidebar;
