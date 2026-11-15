// ** React Imports
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

// ** Store & Actions
// import { getUser } from '../store'
// import { useSelector, useDispatch } from 'react-redux'

// ** Reactstrap Imports
import { Row, Col, Alert } from "reactstrap";

// ** User View Components
import UserTabs from "./view/Tabs";
import PlanCard from "./view/PlanCard";
import UserInfoCard from "./view/UserInfoCard";

// ** Styles
import "@styles/react/apps/app-users.scss";
import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../../core/services/users/users.service";

const UserDetailsPage = () => {
  // ** Store Vars
  // const store = useSelector((state) => state.users);
  // const dispatch = useDispatch();

  // ** Hooks
  const { id } = useParams();

  const { data: user, isPending } = useQuery({
    queryFn: () => getUserDetails(id),
    queryKey: ["user", "details", id],
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 5,
  });

  console.log(user);

  // ** Get suer on mount
  // useEffect(() => {
  //   dispatch(getUser(parseInt(id)));
  // }, [dispatch]);

  const [active, setActive] = useState("1");

  const toggleTab = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  return (
    <div className="app-user-view">
      <Row>
        <Col xl="4" lg="5" xs={{ order: 1 }} md={{ order: 0, size: 5 }}>
          <UserInfoCard user={user} />
        </Col>
        <Col xl="8" lg="7" xs={{ order: 0 }} md={{ order: 1, size: 7 }}>
          <UserTabs active={active} toggleTab={toggleTab} userDetails={user} />
        </Col>
      </Row>
    </div>
  );
  // : (
  //   <Alert color="danger">
  //     <h4 className="alert-heading">User not found</h4>
  //     <div className="alert-body">
  //       User with id: {id} doesn't exist. Check list of all Users:{" "}
  //       <Link to="/apps/user/list">Users List</Link>
  //     </div>
  //   </Alert>
  // );
};
export default UserDetailsPage;
