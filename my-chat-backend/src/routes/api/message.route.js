import express from 'express';
import authMiddleware from '../../middleware/authMiddleware.js';
import {getUsersForSidebar,getMessages,sendMessage} from '../../controllers/message.controller.js';

const router = express.Router();



router.get('/users',authMiddleware,getUsersForSidebar);
router.get('/:userId',authMiddleware,getMessages);
router.post('/send/:id',authMiddleware,sendMessage);

export default router;