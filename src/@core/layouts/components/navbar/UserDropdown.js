// ** React Imports
import { Link, useNavigate } from "react-router-dom";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Third Party Components
import {
  User,
  Mail,
  CheckSquare,
  MessageSquare,
  Settings,
  CreditCard,
  HelpCircle,
  Power,
} from "react-feather";

// ** Reactstrap Imports
import {
  UncontrolledDropdown,
  DropdownMenu,
  DropdownToggle,
  DropdownItem,
} from "reactstrap";

// ** Default Avatar Image
import defaultAvatar from "@src/assets/images/portrait/small/avatar-s-11.jpg";
import { useUserDetails } from "../../../../hooks/useUserDetails";
import { useQueryClient } from "@tanstack/react-query";

const UserDropdown = () => {
  const { data: user } = useUserDetails();
  const navigate = useNavigate();
  console.log(user);

  const removeItemFromStorages = (itemName) => {
    localStorage.removeItem(itemName);
    sessionStorage.removeItem(itemName);
  };

  const queryClient = useQueryClient();

  const handleLogout = () => {
    removeItemFromStorages("token");
    removeItemFromStorages("userId");
    removeItemFromStorages("roles");
    dispatch(logout());
    queryClient.clear();

    toast.success(t("sidebar.logoutSuccess"));
    navigate("/login", { replace: true });
  };

  return (
    <UncontrolledDropdown tag="li" className="dropdown-user nav-item">
      <DropdownToggle
        href="/"
        tag="a"
        className="nav-link dropdown-user-link"
        onClick={(e) => e.preventDefault()}
      >
        <div className="user-nav d-sm-flex d-none">
          <span className="user-name fw-bold">
            {user?.fName} {user?.lName}
          </span>
          <span className="user-status">ادمین</span>
        </div>
        <Avatar
          img={user?.currentPictureAddress}
          imgHeight="40"
          imgWidth="40"
          status="online"
        />
      </DropdownToggle>
      <DropdownMenu end>
        <DropdownItem
          tag={Link}
          to={`/users/details/${user?.id}`}
        >
          <User size={14} className="me-75" />
          <span className="align-middle">Profile</span>
        </DropdownItem>
        <DropdownItem tag={Link} to="/tickets">
          <MessageSquare size={14} className="me-75" />
          <span className="align-middle">Tickets</span>
        </DropdownItem>
        <DropdownItem divider />
        <DropdownItem tag={Link} to="/login">
          <Power size={14} className="me-75" />
          <span className="align-middle" onClick={handleLogout}>
            Logout
          </span>
        </DropdownItem>
      </DropdownMenu>
    </UncontrolledDropdown>
  );
};

export default UserDropdown;
