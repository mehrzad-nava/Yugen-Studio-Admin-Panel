import BreadCrumbs from "../../@core/components/breadcrumbs";
import CreateTabsWithSection from "../../common/components/create-tabs/CreateTabsWithSection";
import { List, User, Clock } from "react-feather";
import TicketsListSection from "./components/TicketsListSection";
import {
  getAllTickets,
  getMyTickets,
  getNotAcceptedTickets,
} from "../../core/services/tickets/ticket.service";
import AppChat from "./chat";

const TicketsPage = () => {
  const ticketTabs = [
    {
      id: 1,
      title: "همه تیکت‌ها",
      Icon: List,
      Section: AppChat,
      props: {
        type: "all",
        fetchTickets: getAllTickets,
      },
    },
    {
      id: 2,
      title: "تیکت‌های من",
      Icon: User,
      Section: AppChat,
      props: {
        type: "mine",
        fetchTickets: getMyTickets,
      },
    },
    {
      id: 3,
      title: "در انتظار پشتیبان",
      Icon: Clock,
      Section: AppChat,
      props: {
        type: "pending",
        fetchTickets: getNotAcceptedTickets,
      },
    },
  ];

  return (
    <>
      {/* <BreadCrumbs title="لیست تیکت‌ها" data={[{ title: "تیکت‌ها" }]} /> */}
      <CreateTabsWithSection tabsData={ticketTabs} />
    </>
  );
};

export default TicketsPage;
