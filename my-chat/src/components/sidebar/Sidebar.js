import React from 'react';

export default function Sidebar() {
  const Sidebar = ({ users, chatRooms, setActiveChat }) => {
    return (
      <div className="sidebar">
        <h3>Users</h3>
        {users.map((user) => (
          <div key={user._id} className="user-item" onClick={() => setActiveChat(user)}>
            <img src={user.profilePicture} alt="Profile" className="avatar" />
            <span>{user.name}</span>
            <span className={user.isOnline ? "online" : "offline"}></span>
          </div>
        ))}
  
        <h3>Chat Rooms</h3>
        {chatRooms.map((room) => (
          <div key={room._id} className="chat-room" onClick={() => setActiveChat(room)}>
            <span>{room.name}</span>
          </div>
        ))}
      </div>
    );
  }
}