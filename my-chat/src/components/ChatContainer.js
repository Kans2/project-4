import  useChatStore  from "../store/useChatStore.js";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import Navbar from '../components/Navbar.js';
import ChatHeader from "../components/ChatHeader.js";
import MessageInput from "./MessageInput.js";
import MessageSkeleton from "./MessageSkeleton.js";

const ChatContainer = () => {
  const { messages, getMessages,subscribeToMessages,  unsubscribeFromMessages, isMessagesLoading, selectedUser } = useChatStore();
  const messageEndRef = useRef(null);
  const [loggedInUserId, setLoggedInUserId] = useState(null);
  const [loggedInUserImage, setLoggedInUserImage] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem("user-info");
    if (userInfo) {
      try {
        const parsedUserInfo = JSON.parse(userInfo);
        setLoggedInUserId(parsedUserInfo?._id);
        setLoggedInUserImage(parsedUserInfo?.image);
      } catch (error) {
        console.error("Error parsing user-info from localStorage:", error);
      }
    }
  }, []);

  useEffect(() => {
    if (selectedUser?._id) {
      getMessages(selectedUser._id);
      subscribeToMessages();
    }
    return () => {
      unsubscribeFromMessages();
    };
  }, [selectedUser?._id, getMessages,subscribeToMessages, unsubscribeFromMessages]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const formatMessageTime = (timestamp) => {
    try {
      return format(new Date(timestamp), "HH:mm");
    } catch (error) {
      console.error("Error formatting timestamp:", error);
      return "";
    }
  };

  const isOwnMessage = (message) => {
    return message.sender === loggedInUserId;
  };

  if (isMessagesLoading) {
    return (
      <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
        <ChatHeader />
        <MessageSkeleton />
        <MessageInput />
      </div>
    );
  }

  return (
    
    <div style={{ flexGrow: 1, display: "flex", flexDirection: "column", overflow: "auto" }}>
   
      <ChatHeader />

      <div style={{ flexGrow: 1, overflowY: "auto", padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
        {messages.map((message) => (
          <div
            key={message._id}
            style={{
              display: "flex",
              alignItems: "flex-start",
              gap: "0.5rem",
              flexDirection: isOwnMessage(message) ? "row-reverse" : "row",
            }}
            ref={isOwnMessage(message) ? messageEndRef : null}
          >
            <div style={{ width: "40px", height: "40px", borderRadius: "50%", overflow: "hidden", border: "1px solid #ddd" }}>
              <img
                src={
                  isOwnMessage(message)
                    ? loggedInUserImage || "/avatar.png"
                    : selectedUser?.image || "/avatar.png"
                }
                alt="profile pic"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ marginBottom: "0.25rem" }}>
                <time style={{ fontSize: "0.75rem", color: "#888", marginLeft: "0.25rem" }}>
                  {formatMessageTime(message.createdAt)}
                </time>
              </div>
              <div
                style={{
                  backgroundColor: isOwnMessage(message) ? "#DCF8C6" : "#F0F0F0",
                  color: "#333",
                  borderRadius: "8px",
                  padding: "0.5rem 0.75rem",
                  maxWidth: "80%",
                  wordBreak: "break-word",
                }}
              >
                {message.image && (
                  <img
                    src={message.image}
                    alt="Attachment"
                    style={{ maxWidth: "200px", borderRadius: "4px", marginBottom: "0.5rem" }}
                  />
                )}
                {message.text && <p>{message.text}</p>}
              </div>
            </div>
          </div>
        ))}
        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};
export default ChatContainer;