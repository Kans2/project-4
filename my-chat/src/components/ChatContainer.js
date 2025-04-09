import useChatStore from "../store/useChatStore.js";
import { useEffect, useRef, useState } from "react";
import { format } from "date-fns";
import ChatHeader from "../components/ChatHeader.js";
import MessageInput from "./MessageInput.js";
import MessageSkeleton from "./MessageSkeleton.js";
import { useAuthStore } from "../store/useAuthStore.js";

const ChatContainer = () => {
  const {
    messages,
    getMessages,
    subscribeToMessages,
    unsubscribeFromMessages,
    isMessagesLoading,
    selectedUser,
    updateMessage,
  } = useChatStore();

  const {socket} = useAuthStore();

  const messageEndRef = useRef(null);
  const [loggedInUserId, setLoggedInUserId] = useState(null);
  const [loggedInUserImage, setLoggedInUserImage] = useState(null);
  const [popupImage, setPopupImage] = useState(null);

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
  }, [selectedUser?._id,getMessages,unsubscribeFromMessages,subscribeToMessages]);


  

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    if (socket?.connected) {
      socket.on('message updated', (updatedMessage) => {
        updateMessage(updatedMessage);
      });
    }

    return () => {
      if (socket?.connected) {
        socket.off('message updated');
      }
    };
  }, [updateMessage, socket?.connected]);

  useEffect(() => {
    if (socket?.connected && loggedInUserId && selectedUser?._id) {
      messages.forEach((message) => {
        if (!message.seen && message.sender !== loggedInUserId) {
          socket.emit('message seen', { messageId: message._id, userId: loggedInUserId });
          // Optimistically update the local state
          updateMessage({ ...message, seen: true });
        }
      });
    }
  }, [messages, loggedInUserId, updateMessage, socket?.connected, selectedUser?._id]);





  const formatMessageTime = (timestamp) => {
    try {
      return format(new Date(timestamp), "HH:mm");
    } catch (error) {
      return "";
    }
  };

  const isOwnMessage = (message) => {
    return message.sender === loggedInUserId;
  };

  const getTailStyle = (own) => {
    return own
      ? { borderBottomRightRadius: "0px", borderBottomLeftRadius: "16px" }
      : { borderBottomLeftRadius: "0px", borderBottomRightRadius: "16px" };
  };

  const isLastMessageFromMe = (index) => {
    const msg = messages[index];
    const nextMsg = messages[index + 1];
    return (
      isOwnMessage(msg) &&
      (!nextMsg || nextMsg.sender !== loggedInUserId)
    );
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

      {/* Image Popup Overlay */}
      {popupImage && (
        <div
          onClick={() => setPopupImage(null)}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "rgba(0, 0, 0, 0.7)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
            cursor: "pointer",
          }}
        >
          <img
            src={popupImage}
            alt="Full View"
            style={{
              maxWidth: "90%",
              maxHeight: "90%",
              borderRadius: "10px",
              boxShadow: "0 0 20px rgba(255,255,255,0.3)",
            }}
          />
        </div>
      )}

      <div
        style={{
          flexGrow: 1,
          overflowY: "auto",
          padding: "1rem",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        {messages.map((message, index) => {
          const own = isOwnMessage(message);
          const showSeen = isLastMessageFromMe(index) && message.seen;

          return (
            <div
              key={message._id}
              style={{
                display: "flex",
                alignItems: "flex-end",
                gap: "0.5rem",
                flexDirection: own ? "row-reverse" : "row",
              }}
              ref={own ? messageEndRef : null}
            >
              {/* Avatar */}
              <div
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "1px solid #ccc",
                }}
              >
                <img
                  src={own ? loggedInUserImage || "/avatar.png" : selectedUser?.image || "/avatar.png"}
                  alt="avatar"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>

              {/* Message Bubble */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: own ? "flex-end" : "flex-start" }}>
                <div
                  style={{
                    backgroundColor: own ? "#d1f7c4" : "#e8e8e8",
                    color: "#000",
                    borderRadius: "16px",
                    padding: "0.5rem 0.75rem",
                    maxWidth: "300px",
                    wordBreak: "break-word",
                    position: "relative",
                    ...getTailStyle(own),
                  }}
                >
                  {/* Image */}
                  {message.image && (
                    <img
                      src={message.image}
                      alt="Attachment"
                      onClick={() => setPopupImage(message.image)}
                      style={{
                        width: "100%",
                        maxHeight: "180px",
                        borderRadius: "8px",
                        marginBottom: message.text ? "0.5rem" : "0",
                        cursor: "pointer",
                        objectFit: "cover",
                      }}
                    />
                  )}

                  {/* Text */}
                  {message.text && <p style={{ margin: 0 }}>{message.text}</p>}
                </div>

                {/* Timestamp and Seen */}
                <div style={{ fontSize: "0.75rem", color: "#999", marginTop: "0.25rem" }}>
                  {formatMessageTime(message.createdAt)}
                  {showSeen && <span style={{ marginLeft: "8px", color: "#4CAF50" }}>Seen</span>}
                </div>
              </div>
            </div>
          );
        })}
        <div ref={messageEndRef} />
      </div>

      <MessageInput />
    </div>
  );
};

export default ChatContainer;