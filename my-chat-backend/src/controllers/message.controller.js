import UserProfile from '../db/UserProfile.js';
import Message from "../db/message.model.js";
import {io,getReceiverSocketId} from '../lib/socket.js';


const getUsersForSidebar = async (req, res) => {
    try {
        const loggedInUserId = req.user._id; // Assuming req.user._id contains the logged-in user's ID

        // Fetch all users from UserProfile, excluding the logged-in user
        const users = await UserProfile.find({ userId: { $ne: loggedInUserId } }).populate('userId', 'name image');

        // Extract relevant user info
        const usersForSidebar = users.map((userProfile) => ({
            _id: userProfile.userId._id,
            name: userProfile.userId.name,
            image: userProfile.userId.image,
            // Add other relevant fields if needed
        }));

        res.status(200).json(usersForSidebar);
    } catch (error) {
        console.error('Error fetching users for sidebar:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};


const getMessages = async (req, res) => {
    try {
        const loggedInUserId = req.user._id; // Assuming req.user._id contains the logged-in user's ID
        const otherUserId = req.params.userId; // Assuming you pass the other user's ID in the URL params

          
        // Find messages between the two users
        const messages = await Message.find({
            $or: [
                { sender: loggedInUserId, receiver: otherUserId },
                { sender: otherUserId, receiver: loggedInUserId },
            ],
        }).sort({ createdAt: 1 }); // Sort messages by creation time
         
        
        res.status(200).json(messages);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

const sendMessage = async (req, res) => {
    try {
        const loggedInUserId = req.user._id;
        const receiverId = req.params.id;
        const { text, image } = req.body; // Include image in request body

        

        const newMessage = new Message({
            sender: loggedInUserId,
            receiver: receiverId,
            text: text || '',
            image: image || '',
        });
        const savedMessage = await newMessage.save()
         // Real-time functionality using Socket.IO
    const receiverSocketId = getReceiverSocketId(receiverId);

    if (receiverSocketId) {
      // Emit the 'receive-message' event to the specific receiver's socket
      io.to(receiverSocketId).emit('receive-message', savedMessage);
    }

        await newMessage.save();

        res.status(201).json(savedMessage);
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
};

export {getUsersForSidebar,getMessages,sendMessage};