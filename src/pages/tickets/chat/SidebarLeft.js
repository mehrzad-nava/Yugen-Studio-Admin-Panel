// ** React Imports
import { useState, useEffect } from "react";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Utils
import { formatDateToMonthShort, isObjEmpty } from "@utils";

// ** Third Party Components
import classnames from "classnames";
import PerfectScrollbar from "react-perfect-scrollbar";
import {
  X,
  Search,
  CheckSquare,
  Bell,
  User,
  Trash,
  Check,
} from "react-feather";

// ** Reactstrap Imports
import {
  CardText,
  InputGroup,
  InputGroupText,
  Badge,
  Input,
  Button,
  Label,
} from "reactstrap";
import { dateConversion } from "../../../utility/utils/dateConversion";

const SidebarLeft = (props) => {
  // ** Props & Store
  const {
    store,
    sidebar,
    handleSidebar,
    userSidebarLeft,
    handleUserSidebarLeft,
    selectedTicketId,
    setSelectedTicketId,
    isLoading,
    isError,
    type,
    accept,
    isAcceptPending,
  } = props;

  const { chats, contacts, userProfile } = store;

  // ** State
  const [query, setQuery] = useState("");
  const [about, setAbout] = useState("");
  const [status, setStatus] = useState("online");

  const filteredChat = chats.filter((ticket) =>
    ticket.problem?.toLowerCase().includes(query.trim().toLowerCase()),
  );

  // ** Handles User Chat Click
  const handleUserClick = (id) => {
    setSelectedTicketId(id);

    if (sidebar === true) {
      handleSidebar();
    }
  };

  // ** Renders Chat
  const renderChats = () => {
    if (isLoading) {
      return (
        <li className="no-results show">
          <h6 className="mb-0">در حال دریافت تیکت‌ها...</h6>
        </li>
      );
    }

    if (isError) {
      return (
        <li className="no-results show">
          <h6 className="mb-0">خطا در دریافت تیکت‌ها</h6>
        </li>
      );
    }

    if (!filteredChat.length) {
      return (
        <li className="no-results show">
          <h6 className="mb-0">تیکتی یافت نشد</h6>
        </li>
      );
    }

    return filteredChat.map((item) => (
      <li
        key={item.id}
        onClick={() => handleUserClick(item.id)}
        className={classnames({
          active: selectedTicketId === item.id,
        })}
      >
        <div className="chat-info flex-grow-1 min-w-0">
          <h5 className="mb-0 text-truncate">{item.problem}</h5>

          <CardText className="text-truncate">{item.describe}</CardText>
        </div>

        <div className="chat-meta text-nowrap">
          <small className="float-end mb-25 chat-time ms-25">
            {dateConversion(item.updateDate)}
          </small>

          <Badge
            className="float-end"
            pill
            color={
              item.isDone
                ? "light-secondary"
                : item.supporterId
                ? "light-success"
                : "light-warning"
            }
          >
            {item.isDone
              ? "بسته شده"
              : item.supporterId
              ? "در حال بررسی"
              : "در انتظار"}
          </Badge>
        </div>
          {type === "pending" && !item.supporterId && !item.isDone && (
            <Button
              color="success"
              outline
              size="sm"
              className="btn-icon text-success"
              disabled={isAcceptPending}
              onClick={(e) => {
                e.stopPropagation();
                accept(item.id);
              }}
              title="پذیرش تیکت"
            >
              <Check size={14} />
            </Button>
          )}
      </li>
    ));
  };

  // ** Handles Filter
  const handleFilter = (e) => {
    setQuery(e.target.value);
  };

  const renderAboutCount = () => {
    if (
      userProfile &&
      userProfile.about &&
      userProfile.about.length &&
      about.length === 0
    ) {
      return userProfile.about.length;
    } else {
      return about.length;
    }
  };

  return store ? (
    <div className="sidebar-left">
      <div className="sidebar">
        <div
          className={classnames("chat-profile-sidebar", {
            show: userSidebarLeft,
          })}
        >
          <header className="chat-profile-header">
            <div className="close-icon" onClick={handleUserSidebarLeft}>
              <X size={14} />
            </div>
            <div className="header-profile-sidebar">
              <Avatar
                className="box-shadow-1 avatar-border"
                img={userProfile.avatar}
                status={status}
                size="xl"
              />
              <h4 className="chat-user-name">{userProfile.fullName}</h4>
              <span className="user-post">{userProfile.role}</span>
            </div>
          </header>
          <PerfectScrollbar
            className="profile-sidebar-area"
            options={{ wheelPropagation: false }}
          >
            <h6 className="section-label mb-1">About</h6>
            <div className="about-user">
              <Input
                rows="5"
                type="textarea"
                defaultValue={userProfile.about}
                onChange={(e) => setAbout(e.target.value)}
                className={classnames("char-textarea", {
                  "text-danger": about && about.length > 120,
                })}
              />
              <small className="counter-value float-end">
                <span className="char-count">{renderAboutCount()}</span> / 120
              </small>
            </div>
            <h6 className="section-label mb-1 mt-3">Status</h6>
            <ul className="list-unstyled user-status">
              <li className="pb-1">
                <div className="form-check form-check-success">
                  <Input
                    type="radio"
                    label="Online"
                    id="user-online"
                    checked={status === "online"}
                    onChange={() => setStatus("online")}
                  />
                  <Label className="form-check-label" for="user-online">
                    Online
                  </Label>
                </div>
              </li>
              <li className="pb-1">
                <div className="form-check form-check-danger">
                  <Input
                    type="radio"
                    id="user-busy"
                    label="Do Not Disturb"
                    checked={status === "busy"}
                    onChange={() => setStatus("busy")}
                  />
                  <Label className="form-check-label" for="user-busy">
                    Busy
                  </Label>
                </div>
              </li>
              <li className="pb-1">
                <div className="form-check form-check-warning">
                  <Input
                    type="radio"
                    label="Away"
                    id="user-away"
                    checked={status === "away"}
                    onChange={() => setStatus("away")}
                  />
                  <Label className="form-check-label" for="user-away">
                    Away
                  </Label>
                </div>
              </li>
              <li className="pb-1">
                <div className="form-check form-check-secondary">
                  <Input
                    type="radio"
                    label="Offline"
                    id="user-offline"
                    checked={status === "offline"}
                    onChange={() => setStatus("offline")}
                  />
                  <Label className="form-check-label" for="user-offline">
                    Offline
                  </Label>
                </div>
              </li>
            </ul>
            <h6 className="section-label mb-1 mt-2">Settings</h6>
            <ul className="list-unstyled">
              <li className="d-flex justify-content-between align-items-center mb-1">
                <div className="d-flex align-items-center">
                  <CheckSquare className="me-75" size="18" />
                  <span className="align-middle">Two-step Verification</span>
                </div>
                <div className="form-switch">
                  <Input
                    type="switch"
                    id="verification"
                    name="verification"
                    defaultChecked
                  />
                </div>
              </li>
              <li className="d-flex justify-content-between align-items-center mb-1">
                <div className="d-flex align-items-center">
                  <Bell className="me-75" size="18" />
                  <span className="align-middle">Notification</span>
                </div>
                <div className="form-switch">
                  <Input
                    type="switch"
                    id="notifications"
                    name="notifications"
                  />
                </div>
              </li>
              <li className="d-flex align-items-center cursor-pointer mb-1">
                <User className="me-75" size="18" />
                <span className="align-middle">Invite Friends</span>
              </li>
              <li className="d-flex align-items-center cursor-pointer">
                <Trash className="me-75" size="18" />
                <span className="align-middle">Delete Account</span>
              </li>
            </ul>
            <div className="mt-3">
              <Button color="primary">Logout</Button>
            </div>
          </PerfectScrollbar>
        </div>
        <div
          className={classnames("sidebar-content", {
            show: sidebar === true,
          })}
        >
          <div className="sidebar-close-icon" onClick={handleSidebar}>
            <X size={14} />
          </div>
          <div className="chat-fixed-search">
            <div className="d-flex align-items-center w-100">
              <div
                className="sidebar-profile-toggle"
                onClick={handleUserSidebarLeft}
              >
                {Object.keys(userProfile).length ? (
                  <Avatar
                    className="avatar-border"
                    img={userProfile.avatar}
                    status={status}
                    imgHeight="42"
                    imgWidth="42"
                  />
                ) : null}
              </div>
              <InputGroup className="input-group-merge ms-1 w-100">
                <InputGroupText className="round">
                  <Search className="text-muted" size={14} />
                </InputGroupText>
                <Input
                  value={query}
                  className="round"
                  placeholder="جستجوی تیکت‌ها..."
                  onChange={handleFilter}
                />
              </InputGroup>
            </div>
          </div>
          <PerfectScrollbar
            className="chat-user-list-wrapper list-group"
            options={{ wheelPropagation: false }}
          >
            <h4 className="chat-list-title">تیکت‌ها</h4>

            <ul className="chat-users-list chat-list media-list">
              {renderChats()}
            </ul>
          </PerfectScrollbar>
        </div>
      </div>
    </div>
  ) : null;
};

export default SidebarLeft;
