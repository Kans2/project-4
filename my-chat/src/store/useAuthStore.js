import { create } from "zustand";
import axios from 'axios';
import toast from "react-hot-toast";
import { io as ioClient } from "socket.io-client";


export const useAuthStore = create((set, get) => ({
  authUser: null, // We might not need this directly managed by Zustand anymore
  isSigningUp: false,
  isLoggingIn: false,
  isUpdatingProfile: false,
  isCheckingAuth: true,
  onlineUsers: [],
  socket: null,
  messages: [],

  checkAuth: async () => {
    set({ isCheckingAuth: true });
    try {
      const userInfo = localStorage.getItem("user-info");
      if (userInfo) {
        const parsedUserInfo = JSON.parse(userInfo);
        // You might want to verify the token with the backend here if needed
        set({ authUser: parsedUserInfo }); // Optionally set authUser if needed elsewhere
        get().connectSocket(parsedUserInfo?._id); // Pass userId to connectSocket
      } else {
        set({ authUser: null });
      }
    } catch (error) {
      console.log("Error in checkAuth:", error);
      set({ authUser: null });
    } finally {
      set({ isCheckingAuth: false });
    }
  },

  login: async (data) => {
    set({ isLoggingIn: true });
    try {
      const res = await axios.post("http://localhost:8080/auth/login", data);
      localStorage.setItem("user-info", JSON.stringify(res.data.user)); // Store user info
      set({ authUser: res.data.user }); // Optionally set authUser
      toast.success("Logged in successfully");
      get().connectSocket(res.data.user?._id); // Connect socket with userId
    } catch (error) {
      toast.error(error.response?.data?.message || "Invalid credentials");
    } finally {
      set({ isLoggingIn: false });
    }
  },

  logout: async () => {
    try {
      localStorage.removeItem("user-info");
      set({ authUser: null });
      toast.success("Logged out successfully");
      get().disconnectSocket();
    } catch (error) {
      toast.error(error.response?.data?.message || "Error logging out");
    }
  },

  connectSocket: (userId) => {
    if (!userId || get().socket?.connected) return;

    const socket = ioClient('http://localhost:8080', {
      query: {
        userId: userId, // Use the provided userId from localStorage
      },
      autoConnect: false,
    });

   

    socket.connect();

     set({ socket: socket });

    socket.on("getOnlineUsers", (userIds) => {
      set({ onlineUsers: userIds });
    });

    socket.on("receive-message", (newMessage) => {
      set((state) => ({
        messages: [...state.messages, newMessage],
      }));
    });
    
    
  },

  disconnectSocket: () => {
    if (get().socket?.connected) get().socket.disconnect();
    set({ socket: null });
  },

  sendMessage: (receiverId, text, image) => {
    const userInfo = localStorage.getItem("user-info");
    const senderId = userInfo ? JSON.parse(userInfo)?._id : null;

    if (senderId && get().socket?.connected) {
      get().socket.emit("send-message", {
        senderId,
        receiverId,
        text,
        image,
      });
    }
  },

  setMessages: (newMessages) => {
    set({ messages: newMessages });
  },

  clearMessages: () => {
    set({ messages: [] });
  },
}));