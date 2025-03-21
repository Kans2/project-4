import express from 'express';
import User from '../../db/User.js';
import Message from '../../db/Messages.js';
import { authMiddleware } from './auth.js';
const router = express.Router();


router.get("/users", authMiddleware,async (req, res) => {
    try {
      const users = await User.find();
      res.json(users);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  });


// Get chat history
router.get("/messages/:userId/:receiverId", authMiddleware,async (req, res) => {
    try {
      const { userId, receiverId } = req.params;
      const messages = await Message.find({
        $or: [
          { sender: userId, receiver: receiverId },
          { sender: receiverId, receiver: userId }
        ]
      }).sort({ timestamp: 1 });
      res.json(messages);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  });

  
// Get message history for a chat room
router.get("/room/:roomId", authMiddleware, async (req, res) => {
  try {
    const { roomId } = req.params;
    const messages = await Message.find({ roomId }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});


// Send message
router.post("/send",authMiddleware, async (req, res) => {
    try {
      const { sender, receiver, text, fileUrl,roomId } = req.body;
      const message = new Message({ sender, receiver, text, fileUrl ,roomId});
      await message.save();
      res.json(message);
    } catch (err) {
      res.status(500).json({ message: "Server error" });
    }
  });
  
  export default router;