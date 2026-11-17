// ** React Imports
import { Fragment } from "react";

// ** Reactstrap Imports
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

// ** Icons Imports
import {
  User,
  Lock,
  Bookmark,
  Bell,
  Link,
  BookOpen,
  Book,
  MessageSquare,
  Inbox,
} from "react-feather";

// ** User Components
import InvoiceList from "./InvoiceList";
import SecurityTab from "./SecurityTab";
import Connections from "./Connections";
import BillingPlanTab from "./BillingTab";
import UserTimeline from "./UserTimeline";
import Notifications from "./Notifications";
import UserProjectsList from "./UserProjectsList";
import ReservesUserSection from "../components/ReservesUserSection";
import CourseUserSection from "../components/CourseUserSection";
import UserCommentSection from "../components/UserCommentSection";

const UserTabs = ({ active, toggleTab, userDetails , isPending }) => {
  return (
    <Fragment>
      <Nav pills className="mb-2">
        <NavItem>
          <NavLink active={active === "1"} onClick={() => toggleTab("1")}>
            <Book className="font-medium-3 me-50" />
            <span className="fw-bold">رزرو ها</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === "2"} onClick={() => toggleTab("2")}>
            <BookOpen className="font-medium-3 me-50" />
            <span className="fw-bold">دوره ها</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === "3"} onClick={() => toggleTab("3")}>
            <MessageSquare className="font-medium-3 me-50" />
            <span className="fw-bold">نظرات</span>
          </NavLink>
        </NavItem>
        <NavItem>
          <NavLink active={active === "4"} onClick={() => toggleTab("4")}>
            <Inbox className="font-medium-3 me-50" />
            <span className="fw-bold">تیکت ها</span>
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent activeTab={active}>
        <TabPane tabId="1">
          <ReservesUserSection userDetails={userDetails} isPending={isPending}/>
        </TabPane>
        <TabPane tabId="2">
          <CourseUserSection />
        </TabPane>
        <TabPane tabId="3">
          <UserCommentSection />
        </TabPane>
      </TabContent>
    </Fragment>
  );
};
export default UserTabs;
