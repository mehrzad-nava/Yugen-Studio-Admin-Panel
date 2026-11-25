// ** React Imports
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// ** Reactstrap Imports
import { Row, Col, Alert } from "reactstrap";

// ** User View Components
import UserTabs from "./view/Tabs";
import PlanCard from "./view/PlanCard";

// ** Styles
import "@styles/react/apps/app-users.scss";
import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../../core/services/users/users.service";
import BreadCrumbs from "../../@core/components/breadcrumbs";
import UserInfoCard from "./components/user-info/UserInfoCard";

const UserDetailsPage = () => {
  const { id } = useParams();

  const { data: user, isPending } = useQuery({
    queryFn: () => getUserDetails(id),
    queryKey: ["user", "details", id],
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });

  const [active, setActive] = useState("1");

  const toggleTab = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  return (
    <div className="app-user-view">
      <BreadCrumbs
        title="جزئیات کاربر"
        data={[{ title: "کاربران", link: "/users" }, { title: "جزئیات کاربر" }]}
      />
      <Row>
        <Col xl="4" lg="5" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <UserInfoCard user={user} isPending={isPending} />
        </Col>
        <Col xl="8" lg="7" xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <UserTabs
            active={active}
            toggleTab={toggleTab}
            userDetails={user}
            isPending={isPending}
          />
        </Col>
      </Row>
    </div>
  );
};
export default UserDetailsPage;
