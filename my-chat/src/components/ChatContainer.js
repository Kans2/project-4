import react,{useState} from "react";
import socket from "../services/socket";
import axios from "axios";

const ChatContainer = ({ activeChat, messages }) => {
    const [messageText, setMessageText] = useState("");
    const [file, setFile] = useState(null);
    const userId = localStorage.getItem("userId");
  
    const sendMessage = async () => {
      if (!messageText.trim() && !file) return;
  
      const messageData = {
        sender: userId,
        receiver: activeChat?._id,
        roomId: activeChat?.roomId,
        text: messageText,
      };
  
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        const res = await axios.post("/api/upload", formData);
        messageData.file = res.data.fileUrl;
      }
  
      socket.emit("sendMessage", messageData);
      setMessageText("");
      setFile(null);
    };
  
    return (
      <div className="chat-box">
        <div className="messages">
          {messages.map((msg) => (
            <div key={msg._id} className={`message ${msg.sender === userId ? "sent" : "received"}`}>
              {msg.file && <img src={msg.file} alt="Attachment" className="attachment" />}
              <p>{msg.text}</p>
            </div>
          ))}
        </div>
  
        <div className="chat-input">
          <input type="text" placeholder="Type a message..." value={messageText} onChange={(e) => setMessageText(e.target.value)} />
          <input type="file" onChange={(e) => setFile(e.target.files[0])} />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    );
  };
  
export default ChatContainer;