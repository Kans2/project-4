// socket.js
import { Server } from "socket.io";
import http from "http";
import express from "express";
import Message from "../db/message.model.js"; // Import your Message model

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://my-realtime-chatapp.onrender.com", // Adjust as needed for your frontend
    methods: ["GET", "POST"],
  },
});

const userSocketMap = {}; // {userId: socketId}

export function getReceiverSocketId(userId) {
  return userSocketMap[userId];
}

io.on("connection", (socket) => {
  console.log("A user connected", socket.id);

  const userId = socket.handshake.query.userId;
  if (userId) {
    userSocketMap[userId] = socket.id;
    console.log(`User ${userId} connected with socket ${socket.id}`);
  }

  io.emit("getOnlineUsers", Object.keys(userSocketMap));

  socket.on("disconnect", () => {
    console.log("A user disconnected", socket.id);
    if (userId) delete userSocketMap[userId];
    io.emit("getOnlineUsers", Object.keys(userSocketMap));
  });

  // Listen for sending a message
  socket.on("send-message", async ({ senderId, receiverId, text, image }) => {
    try {
      const newMessage = new Message({
        sender: senderId,
        receiver: receiverId,
        text: text || "",
        image: image || "",
      });
      const savedMessage = await newMessage.save();

      // Emit the message to the receiver
      const receiverSocketId = getReceiverSocketId(receiverId);
      if (receiverSocketId) {
        io.to(receiverSocketId).emit("receive-message", savedMessage);
        console.log(`Emitted 'receive-message' to receiver: ${receiverId} (socket: ${receiverSocketId})`);
      } else {
        console.log(`Receiver ${receiverId} is offline.`);
      }

      // Optionally emit back to the sender for immediate display
      io.to(socket.id).emit("receive-message", savedMessage);
      console.log(`Emitted 'receive-message' back to sender: ${senderId} (socket: ${socket.id})`);

    } catch (error) {
      console.error("Error saving and emitting message:", error);
    }
  });
    

  socket.on('message seen', async ({ messageId, userId }) => {
    try {
      const updatedMessage = await Message.findByIdAndUpdate(
        messageId,
        { $set: { seen: true } },
        { new: true }
      ).populate('sender', 'name image');

      if (updatedMessage) {
        const senderSocketId = userSocketMap[updatedMessage.sender._id.toString()];
        if (senderSocketId) {
          io.to(senderSocketId).emit('message updated', updatedMessage);
        }
      }
    } catch (error) {
      console.error('Error marking message as seen:', error);
    }
  });



   
  // Typing Indicator
socket.on("typing", ({ receiverId }) => {
  const receiverSocketId = getReceiverSocketId(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("user-typing", { senderId: userId });
  }
});

socket.on("stop-typing", ({ receiverId }) => {
  const receiverSocketId = getReceiverSocketId(receiverId);
  if (receiverSocketId) {
    io.to(receiverSocketId).emit("user-stop-typing", { senderId: userId });
  }
});

  
});

export { io, app, server };