import React,{useEffect,useState} from 'react';
//import socket from 'socket.io-client';
//import axios from 'axios';
//import Sidebar from '../components/sidebar/Sidebar.js';
//import ChatContainer from '../components/ChatContainer.js';
//import Navbar from '../components/Navbar.js'; 

export default function Chat() {
  /*
  const [users, setUsers] = useState([]);
  const [chatRooms, setChatRooms] = useState([]);
  const [activeChat, setActiveChat] = useState(null); // Current user/room
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    fetchUsers();
    fetchChatRooms();
  }, []);

  const fetchUsers = async () => {
   const {res} = axios.get(`/chat/users`, {
      headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`
      }
  }).then(response => {
      console.log(response.data);
  }).catch(error => {
      console.error("Error fetching users", error);
  });

    setUsers(res.data);
  };

  const fetchChatRooms = async () => {
    const res = await axios.get(`/api/chatrooms/${localStorage.getItem("userId")}`);
    setChatRooms(res.data);
  };

  const loadMessages = async () => {
    if (activeChat) {
      const url = activeChat.roomId
        ? `/chat/room/${activeChat.roomId}`
        : `/chat/messages/${localStorage.getItem("userId")}/${activeChat._id}`;
      const res = await axios.get(url);
      setMessages(res.data);
    }
  };

  useEffect(() => {
    loadMessages();
  }, [activeChat]);

  useEffect(() => {
    socket.on("newMessage", (message) => {
      if (
        (activeChat?.roomId && message.roomId === activeChat.roomId) ||
        (message.sender === activeChat?._id || message.receiver === activeChat?._id)
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    return () => socket.off("newMessage");
  }, [activeChat]);
   */
  return (
    /*<div className="chat-page">
    <Navbar />
    <div className="chat-container">
      <Sidebar users={users} chatRooms={chatRooms} setActiveChat={setActiveChat} />
      <ChatContainer activeChat={activeChat} messages={messages} />
    </div>
    </div> */

   <div>
    <h1>I am chat </h1>
   </div>
   
  )
};
