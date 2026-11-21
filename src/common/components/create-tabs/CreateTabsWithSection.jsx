import { Fragment, useState } from "react";
import { Book, MessageSquare } from "react-feather";
import { Nav, NavItem, NavLink, TabContent, TabPane } from "reactstrap";

const CreateTabsWithSection = ({ tabsData, activeTab = false }) => {
  const [active, setActive] = useState(activeTab ? activeTab : tabsData?.[0]?.id);

  const toggleTab = (tab) => {
    if (active !== tab) {
      setActive(tab);
    }
  };

  return (
    <Fragment>
      <Nav pills className="mb-2">
        {tabsData?.map((el, index) => {
          const { id, title, Icon } = el;
          return (
            <NavItem key={index}>
              <NavLink active={active === id} onClick={() => toggleTab(id)}>
                <Icon className="font-medium-3 me-50" />
                <span className="fw-bold">{title}</span>
              </NavLink>
            </NavItem>
          );
        })}
      </Nav>
      <TabContent activeTab={active}>
        {tabsData?.map((el, index) => {
          const { id, Section, props } = el;
          return (
            <TabPane tabId={id} key={index}>
              {active === id && <Section {...props} />}
            </TabPane>
          );
        })}
      </TabContent>
    </Fragment>
  );
};
export default CreateTabsWithSection;
