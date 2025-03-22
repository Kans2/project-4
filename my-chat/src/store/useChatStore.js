// useChatStore.js
import {create} from 'zustand';
import axios from 'axios';
import toast from 'react-hot-toast';
const useChatStore = create((set, get) => ({
    users: [],
    messages: [],
    selectedUser: null,
    isUserLoading: false,
    isMessagesLoading: false,
    error: null,

    getUsers: async () => {
        set({ isUserLoading: true, error: null });
        try {
            const userInfo = JSON.parse(localStorage.getItem('user-info')); // Get user info from localStorage
            if (!userInfo || !userInfo.token) {
                throw new Error('No token found in localStorage');
            }
            const token = userInfo.token; // Extract the token

            const response = await axios.get('http://localhost:8080/messages/users', {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            set({ users: response.data, isUserLoading: false });
        } catch (error) {
            set({ error: error.message, isUserLoading: false });
        }
    },

    getMessages: async (userId) => {
        set({ isMessagesLoading: true, error: null });
        try {
            const userInfo = JSON.parse(localStorage.getItem('user-info'));
            if (!userInfo || !userInfo.token) {
                throw new Error('No token found in localStorage');
            }
            const token = userInfo.token;
    
            const response = await axios.get(`http://localhost:8080/messages/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            set({ messages: response.data, isMessagesLoading: false });
        } catch (error) {
            set({ error: error.message, isMessagesLoading: false });
        }
    },
/*
    sendMessage: async (userId, text, image) => {
        try {
            const response = await axios.post(`/api/messages/send/${userId}`, { text, image });
            set({ messages: [...get().messages, response.data] });
        } catch (error) {
            set({ error: error.message });
        }
    }, */

    setSelectedUser: (user) => {
        set({ selectedUser: user });
        if (user) {
            get().getMessages(user._id);
        } else {
            set({ messages: [] });
        }
    },

    clearError: () => {
        set({ error: null });
    },
}));

export default useChatStore;