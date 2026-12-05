// ** React Imports
import { Fragment, useState, useEffect } from "react";

// ** Chat App Component Imports
import Chat from "./Chat";
import Sidebar from "./SidebarLeft";
import UserProfileSidebar from "./UserProfileSidebar";

// ** Third Party Components
import classnames from "classnames";

// ** Store & Actions
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  acceptTicket,
  getTicketMessages,
} from "../../../core/services/tickets/ticket.service";

import "@styles/base/pages/app-chat.scss";
import "@styles/base/pages/app-chat-list.scss";
import toast from "react-hot-toast";
import { getUserDetails } from "../../../core/services/users/users.service";

const AppChat = ({ type, fetchTickets }) => {
  const {
    data: tickets,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticket", type],
    queryFn: () =>
      fetchTickets({
        pageNumber: 0,
        perPage: 1000,
      }),
    select: (response) => response.data,
    staleTime: 1000 * 60 * 5,
    gcTime: 1000 * 60 * 10,
  });

  // ** States
  const [user, setUser] = useState({});
  const [sidebar, setSidebar] = useState(false);
  const [userSidebarRight, setUserSidebarRight] = useState(false);
  const [userSidebarLeft, setUserSidebarLeft] = useState(false);
  const [selectedTicketId, setSelectedTicketId] = useState(null);

  const {
    data: selectedTicket,
    isLoading: isChatLoading,
    isError: isChatError,
  } = useQuery({
    queryKey: ["ticket", "messages", selectedTicketId],
    queryFn: () => getTicketMessages(selectedTicketId),
    select: (response) => response.data,
    enabled: Boolean(selectedTicketId),
    refetchInterval: 10000,
    refetchIntervalInBackground: false,
  });

  const queryClient = useQueryClient();
  const { mutate: accept, isPending: isAcceptPending } = useMutation({
    mutationFn: acceptTicket,

    onSuccess: (_, id) => {
      toast.success("تیکت با موفقیت پذیرفته شد");

      setSelectedTicketId((prev) => (prev === id ? null : prev));

      return queryClient.invalidateQueries({
        queryKey: ["ticket"],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "پذیرش تیکت ناموفق بود");
    },
  });

  // ** Sidebar & overlay toggle functions
  const handleSidebar = () => setSidebar(!sidebar);
  const handleUserSidebarLeft = () => setUserSidebarLeft(!userSidebarLeft);
  const handleUserSidebarRight = () => setUserSidebarRight(!userSidebarRight);
  const handleOverlayClick = () => {
    setSidebar(false);
    setUserSidebarRight(false);
    setUserSidebarLeft(false);
  };

  // ** Set user function for Right Sidebar
  const handleUser = (obj) => setUser(obj);

  const store = {
    chats: tickets ?? [],
    contacts: [],
    userProfile: {},
    selectedUser: {},
  };

  return (
    <div className="chat-application">
      <div className="content-area-wrapper">
        <Sidebar
          store={store}
          sidebar={sidebar}
          handleSidebar={handleSidebar}
          userSidebarLeft={userSidebarLeft}
          handleUserSidebarLeft={handleUserSidebarLeft}
          selectedTicketId={selectedTicketId}
          setSelectedTicketId={setSelectedTicketId}
          isLoading={isLoading}
          isError={isError}
          type={type}
          accept={accept}
          isAcceptPending={isAcceptPending}
        />
        <div className="content-right">
          <div className="content-wrapper">
            <div className="content-body">
              <div
                className={classnames("body-content-overlay", {
                  show:
                    userSidebarRight === true ||
                    sidebar === true ||
                    userSidebarLeft === true,
                })}
                onClick={handleOverlayClick}
              ></div>
              <Chat
                key={selectedTicketId}
                type={type}
                store={store}
                handleUser={handleUser}
                handleSidebar={handleSidebar}
                userSidebarLeft={userSidebarLeft}
                handleUserSidebarRight={handleUserSidebarRight}
                selectedTicket={selectedTicket}
                isChatLoading={isChatLoading}
                isChatError={isChatError}
              />
              <UserProfileSidebar
                user={user}
                userSidebarRight={userSidebarRight}
                handleUserSidebarRight={handleUserSidebarRight}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppChat;
