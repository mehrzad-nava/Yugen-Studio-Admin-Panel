// ** React Imports
import { Fragment } from "react";

// ** Reactstrap Imports
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

// ** Icons Imports
import {

  Book,
  MessageSquare,
} from "react-feather";

// ** User Components
import ReservesUserSection from "../components/ReservesUserSection";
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
            <MessageSquare className="font-medium-3 me-50" />
            <span className="fw-bold">نظرات</span>
          </NavLink>
        </NavItem>
      </Nav>
      <TabContent activeTab={active}>
        <TabPane tabId="1">
          <ReservesUserSection userDetails={userDetails} isPending={isPending}/>
        </TabPane>
        <TabPane tabId="2">
          <UserCommentSection />
        </TabPane>
      </TabContent>
    </Fragment>
  );
};
export default UserTabs;
