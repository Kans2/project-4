import express from 'express';
import ChatRoom from '../../db/ChatRoom.js';
import { authMiddleware } from './auth.js';


const router = express.Router();


router.post("/newchannel", authMiddleware, async (req, res) => {
    try {
      const { name, members } = req.body;
      const newRoom = new ChatRoom({ name, members });
      await newRoom.save();
      res.json(newRoom);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  });


  router.get("/:userId", authMiddleware, async (req, res) => {
    try {
      const { userId } = req.params;
      const rooms = await ChatRoom.find({ members: userId });
      res.json(rooms);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: "Server error" });
    }
  });


  export default router;