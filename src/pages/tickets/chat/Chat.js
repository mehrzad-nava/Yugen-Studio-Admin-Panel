// ** React Imports
import ReactDOM from "react-dom";
import { useState, useEffect, useRef } from "react";

// ** Custom Components
import Avatar from "@components/avatar";

// ** Third Party Components
import classnames from "classnames";
import PerfectScrollbar from "react-perfect-scrollbar";
import {
  MessageSquare,
  Menu,
  PhoneCall,
  Video,
  Search,
  MoreVertical,
  Mic,
  Image,
  Send,
  CheckCircle,
  Check,
} from "react-feather";

// ** Reactstrap Imports
import {
  Form,
  Label,
  Input,
  Button,
  InputGroup,
  DropdownItem,
  DropdownMenu,
  DropdownToggle,
  InputGroupText,
  UncontrolledDropdown,
} from "reactstrap";
import { dateConversion } from "../../../utility/utils/dateConversion";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { sendTicketMessage } from "../../../core/services/tickets/ticket.service";
import toast from "react-hot-toast";
import { Link } from "react-router-dom";

const ChatLog = (props) => {
  // ** Props & Store
  const {
    handleUser,
    handleUserSidebarRight,
    handleSidebar,
    store,
    userSidebarLeft,
    selectedTicket,
    isChatLoading,
    isChatError,
    type,
  } = props;
  const { userProfile } = store;

  const canSend =
    type === "mine" && Boolean(selectedTicket) && !selectedTicket.isDone;

  // ** Refs & Dispatch
  const chatArea = useRef(null);

  // ** State
  const [msg, setMsg] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  // ** Scroll to chat bottom
  const scrollToBottom = () => {
    const chatContainer = ReactDOM.findDOMNode(chatArea.current);
    chatContainer.scrollTo({
      top: chatContainer.scrollHeight,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const selectedUserLen = selectedTicket?.ticketMessages?.length;

    if (selectedUserLen) {
      scrollToBottom();
    }
  }, [selectedTicket?.id, selectedTicket?.ticketMessages?.length]);

  // ** Formats chat data based on sender
  const formattedChatData = () => {
    if (!selectedTicket) return [];

    const chatLog = [
      {
        id: selectedTicket.id,
        userId: selectedTicket.userId,
        text: selectedTicket.describe,
        insertDate: selectedTicket.insetDate,
        isSupport: false,
      },
      ...(selectedTicket.ticketMessages ?? []),
    ].filter((message) =>
      message.text.toLowerCase().includes(searchQuery.trim().toLowerCase()),
    );

    const formattedChatLog = [];

    let msgGroup = {
      senderId: chatLog[0]?.userId,
      isSupport: chatLog[0]?.isSupport,
      messages: [],
    };

    chatLog.forEach((msg, index) => {
      if (
        msgGroup.senderId === msg.userId &&
        msgGroup.isSupport === msg.isSupport
      ) {
        msgGroup.messages.push({
          id: msg.id,
          msg: msg.text,
          time: msg.insertDate,
          isSeen: msg.IsSeen,
        });
      } else {
        formattedChatLog.push(msgGroup);
        msgGroup = {
          senderId: msg.userId,
          isSupport: msg.isSupport,
          messages: [
            {
              id: msg.id,
              msg: msg.text,
              time: msg.insertDate,
              isSeen: msg.IsSeen,
            },
          ],
        };
      }
      if (index === chatLog.length - 1) formattedChatLog.push(msgGroup);
    });
    return formattedChatLog;
  };

  // ** Renders user chat
  const renderChats = () => {
    const chats = formattedChatData();

    if (!chats.length)
      return <p className="text-center text-muted mt-2">پیامی یافت نشد</p>;

    return chats.map((item, index) => {
      return (
        <div
          key={index}
          className={classnames("chat", {
            "chat-left": !item.isSupport,
          })}
        >
          <div className="chat-body">
            {item.messages.map((chat) => (
              <div key={chat.id} className="chat-content">
                <p className="mb-0">{chat.msg}</p>
                <small className="d-block text-end opacity-75 mt-50">
                  {new Date(chat.time).toLocaleTimeString("fa-IR", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                  {item.isSupport &&
                    (chat.isSeen ? (
                      <span className="d-inline-flex ms-50">
                        <Check size={13} />
                        <Check size={13} style={{ marginLeft: "-8px" }} />
                      </span>
                    ) : (
                      <Check size={13} className="ms-50" />
                    ))}
                </small>
              </div>
            ))}
          </div>
        </div>
      );
    });
  };

  // ** Opens right sidebar & handles its data
  const handleAvatarClick = (obj) => {
    handleUserSidebarRight();
    handleUser(obj);
  };

  // ** On mobile screen open left sidebar on Start Conversation Click
  const handleStartConversation = () => {
    if (!selectedTicket && !userSidebarLeft && window.innerWidth < 992) {
      handleSidebar();
    }
  };

  const queryClient = useQueryClient();
  const { mutate: sendMessage, isPending: isSendPending } = useMutation({
    mutationFn: sendTicketMessage,

    onSuccess: (_, variables) => {
      setMsg("");
      return queryClient.invalidateQueries({
        queryKey: ["ticket", "messages", variables.ticketId],
      });
    },

    onError: (error) => {
      toast.error(error.response?.data?.message || "ارسال پیام ناموفق بود");
    },
  });

  // ** Sends New Msg
  const handleSendMsg = (e) => {
    e.preventDefault();

    if (msg.trim().length && canSend && !isSendPending) {
      sendMessage({
        text: msg.trim(),
        ticketId: selectedTicket.id,
      });
    }
  };

  // ** ChatWrapper tag based on chat's length
  const ChatWrapper = selectedTicket ? PerfectScrollbar : "div";

  return (
    <div className="chat-app-window">
      <div
        className={classnames("start-chat-area", {
          "d-none": selectedTicket,
        })}
      >
        <div className="start-chat-icon mb-1">
          <MessageSquare />
        </div>
        <h4
          className="sidebar-toggle start-chat-text"
          onClick={handleStartConversation}
        >
          Start Conversation
        </h4>
      </div>
      {selectedTicket ? (
        <div className="active-chat">
          <div className="chat-navbar">
            <header className="chat-header">
              <div className="d-flex align-items-center">
                <div
                  className="sidebar-toggle d-block d-lg-none me-1"
                  onClick={handleSidebar}
                >
                  <Menu size={21} />
                </div>
                <h6 className="mb-0">{selectedTicket.problem}</h6>
              </div>
              <div className="d-flex align-items-center">
                {showSearch && (
                  <Input
                    bsSize="sm"
                    className="me-1"
                    placeholder="جستجوی پیام..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    autoFocus
                  />
                )}

                <Search
                  size={18}
                  className="cursor-pointer d-sm-block d-none"
                  onClick={() => {
                    setShowSearch(!showSearch);
                    setSearchQuery("");
                  }}
                />
                <UncontrolledDropdown className="more-options-dropdown">
                  <DropdownToggle
                    className="btn-icon"
                    color="transparent"
                    size="sm"
                  >
                    <MoreVertical size="18" />
                  </DropdownToggle>
                  <DropdownMenu end>
                    <DropdownItem
                      onClick={() =>
                        handleAvatarClick({ id: selectedTicket.userId })
                      }
                    >
                      پروفایل کاربر
                    </DropdownItem>
                    <DropdownItem
                      tag={Link}
                      to={`/users/details/${selectedTicket.userId}`}
                    >
                      جزییات کاربر
                    </DropdownItem>
                  </DropdownMenu>
                </UncontrolledDropdown>
              </div>
            </header>
          </div>

          <ChatWrapper
            ref={chatArea}
            className="user-chats"
            options={{ wheelPropagation: false, suppressScrollX: true }}
          >
            <div className="chats">{renderChats()}</div>
          </ChatWrapper>

          <Form className="chat-app-form" onSubmit={(e) => handleSendMsg(e)}>
            <InputGroup className="input-group-merge me-1 form-send-message">
              <Input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="پیام خود را بنویسید..."
                disabled={!canSend || isSendPending}
              />
            </InputGroup>
            <Button
              type="submit"
              className="send"
              color="primary"
              disabled={!canSend || isSendPending || !msg.trim()}
            >
              <Send size={14} className="" />
            </Button>
          </Form>
        </div>
      ) : null}
    </div>
  );
};

export default ChatLog;
