// useChatStore.js
import {create} from 'zustand';
import axios from 'axios';
import {useAuthStore} from './useAuthStore.js';
const useChatStore = create((set, get) => ({
    users: [],
    messages: [],
    selectedUser: null,
    isUserLoading: false,
    isMessagesLoading: false,
    error: null,
    typingUsers: [],




    updateMessage: (updatedMessage) => {
        set((state) => ({
          messages: state.messages.map((msg) =>
            msg._id === updatedMessage._id ? updatedMessage : msg
          ),
        }));
      },


   
setTypingUser: (userId) => {
    set((state) => ({
        typingUsers: [...new Set([...state.typingUsers, userId])]
    }));
},

removeTypingUser: (userId) => {
    set((state) => ({
        typingUsers: state.typingUsers.filter((id) => id !== userId)
    }));
},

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
                console.error('getMessages: No token found in localStorage');
                set({ error: 'Authentication error', isMessagesLoading: false });
                return; // Stop execution if no token
            }
            const token = userInfo.token;

            const response = await axios.get(`http://localhost:8080/messages/${userId}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            console.log('getMessages: API response:', response.data);

            set({ messages: response.data, isMessagesLoading: false });
        } catch (error) {
            console.error('getMessages: API error:', error);
            set({ error: error.message, isMessagesLoading: false });
        }
    },

    sendMessage: async (messageData) => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('user-info'));
            if (!userInfo || !userInfo.token) {
                throw new Error('No token found in localStorage');
            }
            const token = userInfo.token;
    
            const selectedUser = get().selectedUser; // Get selectedUser from the store
    
            if (!selectedUser) {
                throw new Error('No selected user');
            }
    
            const response = await axios.post(
                `http://localhost:8080/messages/send/${selectedUser._id}`, // Use selectedUser._id
                messageData, // Pass messageData object
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            set({ messages: [...get().messages, response.data] });
        } catch (error) {
            set({ error: error.message });
        }
    },

    subscribeToMessages: () => {
        const { selectedUser, setTypingUser, removeTypingUser } = get();
        const socket = useAuthStore.getState().socket;
    
        if (!selectedUser || !socket) return;
    
        socket.on("receive-message", (newMessage) => {
            const isMessageInCurrentChat =
                (newMessage.sender === selectedUser._id && newMessage.receiver === useAuthStore.getState().authUser?._id) ||
                (newMessage.receiver === selectedUser._id && newMessage.sender === useAuthStore.getState().authUser?._id);
    
            if (isMessageInCurrentChat) {
                set((state) => ({
                    messages: [...state.messages, newMessage],
                }));
            }
        });
          
          
    
        socket.on("user-typing", ({ senderId }) => {
            setTypingUser(senderId);
        });
    
        socket.on("user-stop-typing", ({ senderId }) => {
            removeTypingUser(senderId);
        });
    },  
     unsubscribeFromMessages: () => {
        const socket = useAuthStore.getState().socket;
        if (socket) {
          socket.off("receive-message");
        }
      },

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